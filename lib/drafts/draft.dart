import 'dart:convert';
import 'dart:io';

import 'package:flutter/foundation.dart';
import 'package:path/path.dart' as p;

import '../files/reading_memory.dart';
import '../workspace/page_order.dart';
import 'draft_folder.dart';
import 'draft_seal.dart';

/// A PDF with its name.
typedef NamedContents = ({String name, Contents contents});

/// An open file as a draft needs to know it.
typedef FileState = ({
  /// With everything that was put into the file so far.
  NamedContents now,

  /// What was done to it, in words for the name of the copy.
  Set<String> changes,

  /// What was opened, or the last copy that was saved. Null for a new file.
  NamedContents? saved,

  /// See `WorkingFile.made`.
  String? made,
  int savedPages,

  /// Where the pages come from in [saved]. Null while they are the same ones.
  PageOrder? order,

  /// The page in view, counted from 1.
  int page,

  /// The place and the bookmarks. Null when the app remembers them for [saved].
  ReadingNotes? notes,
});

/// What an open tool has done. See `ToolDraft`.
typedef DraftWork = ({Map<String, Object?> content, List<NamedContents> files});

/// A [DraftWork] on a file with a password, locked by a [DraftSeal] with these [locks].
class SealedWork {
  const SealedWork(this.text, this.locks, this.files);

  /// The content and the names of the files.
  final Uint8List text;
  final List<String> locks;
  final List<Contents> files;

  /// What [text] is made from.
  static String textOf(Map<String, Object?> content, List<String> names) =>
      jsonEncode({'content': content, 'names': names});

  /// Throws when it is damaged. [seal] is one that the [locks] have given.
  Future<DraftWork> open(DraftSeal seal) async {
    final key = seal.key;
    Future<Uint8List> unlock(Uint8List locked) async =>
        await compute<(Uint8List, Uint8List), Uint8List?>(_unlock, (locked, key)) ??
        (throw const FormatException('Not whole'));
    final json = jsonDecode(utf8.decode(await unlock(text))) as Map<String, Object?>;
    final names = (json['names']! as List<Object?>).cast<String>();
    return (
      content: json['content']! as Map<String, Object?>,
      files: [
        for (final (index, file) in files.indexed)
          (name: names[index], contents: Contents(await unlock(await file.read()))),
      ],
    );
  }

  static Uint8List? _unlock((Uint8List, Uint8List) task) => DraftSeal.unlock(task.$1, task.$2);
}

/// An open file with work that is not saved.
///
/// It never holds a password. A file that has one is kept as it is, still locked, and going on asks for the password.
/// What an open tool has done to it is [sealed].
class Draft {
  const Draft(this.file, {this.locked, this.tool, this.start, this.work, this.sealed});

  /// [folder] is where the files are. Throws when [json] does not make sense.
  factory Draft.fromJson(Map<String, Object?> json, String folder) {
    // The same file twice is the same contents.
    final known = <String, Contents>{};
    Contents contentsOf(Map<String, Object?> item) {
      final path = p.join(folder, p.basename(item['file']! as String));
      return known[path] ??= Contents.inFile(File(path), item['size']! as int);
    }

    NamedContents file(Object? json) {
      final item = json! as Map<String, Object?>;
      return (name: item['name']! as String, contents: contentsOf(item));
    }

    final now = file(json['now']);
    return Draft(
      (
        now: now,
        changes: {...(json['changes']! as List<Object?>).cast<String>()},
        saved: json['saved'] == null ? null : file(json['saved']),
        made: json['made'] as String?,
        savedPages: json['savedPages']! as int,
        order: (json['order'] as List<Object?>?)?.cast<int?>().toList(),
        page: json['page']! as int,
        notes: switch (json['notes']) {
          final Map<String, Object?> notes => ReadingNotes.fromJson(notes),
          _ => null,
        },
      ),
      locked: json['isLocked'] == true ? now.contents : null,
      tool: json['tool'] as String?,
      start: json['start'] as String?,
      work: switch (json['work']) {
        {'content': final Map<String, Object?> content, 'files': final List<Object?> files} => (
          content: content,
          files: [for (final item in files) file(item)],
        ),
        _ => null,
      },
      sealed: switch (json['work']) {
        {
          'sealed': final String text,
          'locks': final List<Object?> locks,
          'files': final List<Object?> files,
        } =>
          SealedWork(base64Decode(text), locks.cast<String>(), [
            for (final item in files) contentsOf(item! as Map<String, Object?>),
          ]),
        _ => null,
      },
    );
  }

  final FileState file;

  /// A copy with the password of the file that was opened, to keep in the place of the one without. The person has
  /// taken the password off, but nobody else should find the pages.
  final Contents? locked;

  /// The names of the open tool and of the way in which it was started.
  final String? tool, start;
  final DraftWork? work;

  /// In the place of [work] when the file has a password, or had one.
  final SealedWork? sealed;

  /// With the [work] that was [sealed].
  Draft opened(DraftWork work) => Draft(file, locked: locked, tool: tool, start: start, work: work);

  /// Everything that has to be in files.
  Set<Contents> get contents => {?file.saved?.contents, ..._work};

  /// The open file as it is now, and what its tool has added.
  Set<Contents> get _work => {
    locked ?? file.now.contents,
    for (final item in work?.files ?? const <NamedContents>[]) item.contents,
    ...?sealed?.files,
  };

  /// How large the work is, in bytes. What was opened does not count.
  int get size => _work.fold(0, (sum, contents) => sum + contents.size);

  Map<String, Object?> toJson() {
    Map<String, Object?> describe(String? name, Contents contents) => {
      'name': ?name,
      'file': contents.fileName!,
      'size': contents.size,
    };
    final (:now, :changes, :saved, :made, :savedPages, :order, :page, :notes) = file;
    return {
      'now': describe(now.name, locked ?? now.contents),
      'changes': [...changes],
      if (locked != null) 'isLocked': true,
      if (saved != null) 'saved': describe(saved.name, saved.contents),
      'made': ?made,
      'savedPages': savedPages,
      'order': ?order,
      'page': page,
      'notes': ?notes?.toJson(),
      'tool': ?tool,
      'start': ?start,
      if (work case final work?)
        'work': {
          'content': work.content,
          'files': [for (final item in work.files) describe(item.name, item.contents)],
        },
      if (sealed case final sealed?)
        'work': {
          'sealed': base64Encode(sealed.text),
          'locks': sealed.locks,
          'files': [for (final contents in sealed.files) describe(null, contents)],
        },
    };
  }
}
