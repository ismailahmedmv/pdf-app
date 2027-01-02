# Guide for whoever works on this next

Written for a developer or a coding agent who has seen nothing but this repository. [README.md](README.md) says what the
app does and how to build it. This file says how it is put together, which rules keep it working, and what is left.

**Keep this file true.** When a piece of work ends, or stops halfway, update it in the same pull request.

## Start here

1. **Before the first commit, set the address of this copy.** The repository is public, and the address of a computer's own
   Git settings would be readable by everybody for good:
   `git config user.name "Claude" && git config user.email "noreply@anthropic.com"`. Check
   with `git var GIT_AUTHOR_IDENT` and `git var GIT_COMMITTER_IDENT` before you commit, and with
   `git log origin/main..HEAD --format='%ae %ce'` before you push.
2. Read "The owner's rules" below, then the part of the code you need. Work on `ios-native` starts with
   [its own guide](ios-native/AGENTS.md), and a release with [RELEASING.md](RELEASING.md).
3. Run `flutter pub get` in each new copy or worktree. It also makes the code for the texts, which is not in Git. Flutter
   must be 3.50.4. The release and test scripts need `gh`, signed in.
4. Start every change from `origin/main`, on a branch. Without a newer wish of the owner, the work comes in this order: the second
   test version of the Swift app, with the fault in typed signatures under "Known limits" repaired; then the small faults in
   Edit, also under "Known limits", and "Approved by the owner, not built yet", for the next version of each app; then "What is
   left, in order". Each version needs the security review, the full test and the records, and the next one for Android also
   needs point 3 of "What is left" first. What is under "Waiting for the owner" is not yours to do or to decide.

**What is not in this repository.** Ask the owner for anything that is not here. No key is needed on
your computer: all of them are in the GitHub environments, and only the release workflows can use them.

## Where things stand

Last updated on 2 January 2027. Nothing is public. The owner has tried the basics of the Swift app on a real
device: they work, but a typed signature looks coarse in the app. Nobody has tried Android 0.2.0 on a real phone yet.

| App | With testers | On `main` since then |
| --- | --- | --- |
| Shared app, Android | 0.2.0 (2), app code 91038ca | Edit keeps numbers and brackets beside Dhivehi words in place (pull request 39). Edit keeps bold words and colours, warns in time, and is in the bar and the menu of a file (45). Locking the answers of a form, details for the next form, search results as a list, a white edge and US Letter for photos, shortcuts on the icon on Windows and Linux, and unfinished work on a locked file is locked too (46). What an audit of all this found is repaired: limits for the locking of answers, a new key after a changed password, and smaller faults (47). `main` has the number 0.3.0 for the next version, whose record is still empty. A picture that is deleted in Edit stays in an old file when letters elsewhere are drawn with it (49). What five reviews of all this found is repaired: the list of search results, the menu of the details above the keyboard, the locking of unfinished work, and damaged fonts (50) |
| Swift app, iPhone and iPad | 0.1.0 (1), from 72c4d2b | Saving long files without stopping the screen (23), and all of Edit (25, 30, 34, 38, 40) |
| Shared app on Mac, Windows, Linux and the web | Never released | The same code as Android |

The search, details and cropping of the Swift app (pull request 48) are on `main` too. Finished changes collect there for
one bigger next version of each app. That version needs a security review and a full test of everything after the commits
above. The checks after the last releases are done and written down.

The shared app is made for Android 7, macOS 12 and Windows 10, and the Swift app for iOS 16.4, and later versions of each. The
oldest Android version comes from Flutter's own default, so check it after upgrading Flutter.

| Part | State |
| --- | --- |
| Read: scroll, zoom, search, contents, bookmarks, dark pages, one page at a time, passwords, print, share | Done |
| Comment: highlight, underline, strike through, draw, notes | Done |
| Arrange: move, turn, delete, extract, combine, add pictures | Done |
| Crop, make smaller, passwords, pages as pictures or text | Done |
| Edit: type in a line that is on the page already, delete lines and pictures | Done in both apps. Moving, resizing and replacing pictures is not started |
| Fill in and sign: form fields, text, ticks, dates, signatures, details for the next form, a copy with locked answers | Done |
| Scan paper on phones and tablets, and read aloud | Written. Only tested with stand-ins for the camera and the voices |
| Builds for Android, iPhone and iPad, Mac, Windows, Linux and web | Pass on GitHub |
| A separate app for iPhone and iPad, in Swift | In `ios-native`, with its own guide. It takes the place of the Flutter app there, so the iOS parts of the Flutter app get nothing new |
| Unfinished work comes back after the system has stopped the app, and goes after 30 days | Done. Tested by killing the Linux app. Not tried on Android |
| English and Dhivehi, from right to left | Done. No Dhivehi reader has checked the words yet |
| First screen, question for the language, help page, page of what the app keeps, lock on limited files | Done |
| Placing things with the keyboard (F1 shows the keys) or a screen reader | Done. Tested with real keys and with the actions of a screen reader, but no real screen reader |
| "Open with" on Windows | Written in `windows/runner/open_with.cpp`. The registry part was tested under Wine, not on Windows |
| Links in a PDF open after a question, and Settings leads to the privacy policy and a way to ask | Done. Not tried on a real device |
| Holding the app's icon on Android gives shortcuts to scan, open and sign. A right click on Windows and Linux gives the last two | Android: done, and tried on emulators by `tool/try_android.py`. Windows: `windows/runner/jump_list.cpp`, and its list is checked by the try-out. Linux: in the menu entry of `linux/packaging`, which has only been checked as a file |
| A computer offers the files that were open last, and shows where the link under the mouse leads | Done. Tested on Linux only |
| Photos get pages of their own shape, or sheets of A4 or US Letter with a white edge, as the person chooses. The last answer comes first | Done |
| Photos that are shared with the app become a PDF, and the file in sight comes back after Android has stopped the app, as does a file that was being chosen | Done. Tried on emulators by `tool/try_android.py` |
| Files dropped on the window, its title, the menu of the Mac | Done. Drops tried on Linux, in Chrome and under Wine, not on a Mac |
| Automatic try-out on emulators, simulators and desktops | Has passed on every system |
| Real phones and tablets, printers, screen readers | Only the basics of the Swift app: open, note, signature, save and share |
| Saved files opened in other PDF apps, such as Apple Preview | Not tried. PDFium, Poppler, MuPDF, qpdf and pypdf read them correctly |
| Safari and Firefox | Not tried. Chrome works |
| Scans for leaked keys and known holes in libraries | Run on every change. See [RELEASING.md](RELEASING.md) |
| Release from one command | `tool/release.py`. Used for the first versions in TestFlight and Google Play's internal testing. The Mac app and the public stores have not been tried yet. See [RELEASING.md](RELEASING.md) |
| Packages for the Microsoft Store and the Snap Store, store pages | Not started |

## The owner's rules

In force on 1 January 2027. Several replace older ones. When the owner says something newer, follow that and correct this list.

**Without asking**

- Merge a pull request once "Everything passed" and the scans are green on its newest commit, then tell the owner in a few lines.
- Send a version to the testers in TestFlight and Google Play's internal testing, once its records, review and full test are done.
- Fix bugs and clear faults, with a test. Look for your own way around an obstacle first. Ask only when every other way is used
  up, and put everything that needs the owner in one message.

**Only after the owner's yes**

- Anything public: a store release, a store page, a new public place. Also deleting, spending money, registering a name, and
  changing live settings, such as those of this repository or of a store.
- A new function that the owner has not picked, or a visible change of the design.
- Passwords and codes, declarations, terms, signatures and payments are steps that the owner takes, not an agent.

**How to work**

- Free to run, little upkeep, and working for years. In the end free on Google Play, the App Store and the Microsoft Store.
- iPhone, iPad and Android come first, then Mac, Windows, Linux and the web. That is an order: no check is dropped.
- Fewer and bigger versions, with short build numbers: see [RELEASING.md](RELEASING.md).
- Claude Opus writes the code and does the checks, reviews and suggestions. Keep the costliest mode for security, server code
  and other hard parts. One full review for each change, by a separate helper: see "Before a change is merged".
- Test as fully as [RELEASING.md](RELEASING.md) says before each release. If a test shows a big problem or a possible improvement,
  tell the owner at once and go on testing. Turn tests that were done by hand into scripts that end in a few lines.
- Use made-up documents only, never somebody's real papers.
- Keep this guide current whenever a piece of work finishes or stops.

**Computers and phones of the owner**

- Builds, simulators and the try-outs run on GitHub's free machines, not on the owner's Mac, also when you work there. Small things such as
  `flutter analyze` or the tests of one file are fine. For the rest, push the branch and open a draft pull request.
- `tool/full_test.py`, which a release of the shared app needs, runs on GitHub too: the workflow "Full test of the shared app"
  (`full-test.yml`), only by hand. Do not run it on the Mac.
- Ask before you use the Mac's simulators. It is shared: one project at a time, and delete nothing that belongs to another.
- Ask before you install anything on a phone of the owner.

**Apple's sites and the stores**

- Never sign in to any Apple site on a cloud computer or in an agent's built-in browser.
- Use Apple's official App Store Connect API for uploads and status, through the workflows here ("Try the keys", "Release to testers").
  Never ask for a key. Open App Store Connect only in Chrome on the owner's Mac, and only
  for a job that the owner asked for and the API cannot do. Take one tab and one step at a time, and nothing in bulk.
  If it is signed out, leave it and ask the owner to sign in. Do nothing that could get the account flagged or banned.
- Look for notices of the stores about the app and repair what they name, within these limits. Forms and terms stay with the owner.

## What the app must stay

- Everything happens on the device. No server, account, advert, tracking or paid service.
- Little upkeep: few packages, versions held by `pubspec.lock`, and the PDF engine behind one interface so that it can be
  replaced.
- The person's original file is never changed. The app saves copies.
- Our own code, words and artwork. Do not copy from other PDF apps.
- The name is a placeholder. Use `tool/set_app_name.dart`, and do not put another name in this repository before the
  owner says that it is cleared. The id `app.candorpdf` is the owner's choice for the stores and stays
  for good, whatever the app is called. Windows and Linux keep `io.github.ismailahmedmv.pdfapp`: no store has them, and
  that id only names their file links, menu entry and data folder.
- The code is under the MIT licence, in `LICENSE`. Parts made by others keep their own licences.
- `PRIVACY.md` names its maker, as the owner chose. It never gets a mail address. It also has the name of the app,
  which `tool/set_app_name.dart` does not change, so change it there by hand.
- The repository is public. Keep secrets, keys, email addresses and private links out of files, commits and pull requests.

## How the code is laid out

| Folder | What it holds |
| --- | --- |
| `lib/workspace` | The open files. `workspace.dart` holds the tabs, `working_file.dart` one file with its versions for undo, `file_view.dart` the screen around it, `tool_frame.dart` the screen of a tool, and `last_files.dart` what was open last on a computer |
| `lib/home` | Home: recent files, the tools and settings. `first_screen.dart` is there until the first file is opened, `kept_view.dart` shows and deletes what the app keeps, `help_view.dart` has the answers, and `icon_shortcuts.dart` starts what the shortcuts on the icon say, on Android, Windows and Linux |
| `lib/drafts` | Unfinished work on disk. `draft_store.dart` holds the folders, `draft_keeper.dart` decides when to write, `draft_seal.dart` locks the work on a file with a password, and `draft_stay.dart` says when old work goes |
| `lib/words` | Every text that a person can see, in `words_en.arb` and `words_dv.arb`. `words.dart` has the ways to reach them |
| `lib/reader` | Reading, on top of the `pdfrx` viewer. `reading_session.dart` holds the page, the bookmarks and the choices, and `search_results.dart` the list of what a search has found |
| `lib/comment` | Highlights, drawings and notes. `comment_session.dart` holds the work and undo |
| `lib/arrange` | The page grid. `arrange_model.dart` holds the order, selection and undo, with no screen code |
| `lib/sign` | Filling in and signing. `sign_session.dart` holds the answers, placed items and undo, `details_store.dart` the texts for the next form, and `lock_question.dart` asks about the answers before a form is saved or shared |
| `lib/edit` | Changing text and pictures that are on the page already. `edit_session.dart` holds the work and undo, `edited_line.dart` where a changed line stands, and `edit_layer.dart` the typing on the page |
| `lib/crop`, `lib/shrink`, `lib/protect`, `lib/export` | One small tool each |
| `lib/tools` | The list of all tools, and parts that several of them use |
| `lib/engine` | Everything that changes a PDF. `pdf_editor.dart` is the interface the screens use |
| `lib/engine/pdfium` | The code behind it, which calls PDFium. The web worker is built from the same source |
| `lib/scan` | Scanning paper. The system's own scanner is opened by `PaperScanner.kt` and `PaperScanner.swift` |
| `lib/read_aloud` | Reading aloud. `read_aloud_session.dart` holds the place, `reading_text.dart` finds the sentences |
| `lib/files` | Choosing, saving, sharing and printing, recent files, and files that the system hands over. `reading_memory.dart` keeps the reading choices, last page and bookmarks as small JSON files, or in the browser's local storage |
| `lib/core` | Name, theme, opening a document with its password |
| `tool` | Scripts for the name, the icons, the web worker, the Android check and releases. `release.py` is where a release starts |

There are three layouts, chosen by `ScreenKind` in `lib/core/theme.dart`. A phone has bars at the top and the bottom. A
tablet adds panels at the sides. A computer has a row of open files, the open tool in a panel at the left, and lists at
the right. A narrow window on a computer looks like a phone, but keeps its row of files.

A tool that works on the pages builds a `ToolFrame` and hands it a `ToolWork`, which has the undo steps and makes the
changed file. Its `draft` is what to keep on disk in case the app is stopped, and `goOnWith` brings that back. A tool with only choices to make builds a `PanelTool`. Both reach the open file through
`FileController.of(context)`. Work on a file becomes a new version of its `WorkingFile` and is on disk only after Save. A
tool that moves, adds or deletes pages hands over a `PageWork`, so that bookmarks can follow their pages.

A change to a PDF goes from a screen to `pdfEditor`, then as plain numbers, text and bytes to another isolate, or to a web
worker in the browser. `engine_request.dart` runs it there and returns new bytes or a problem. The engine knows no
sentences: it throws an `EngineFailure` with a `PdfEditReason`, which travels by its name, and `words.problem` has the text
for it. A problem with form fields also carries their ids.

Texts come from `context.words`, or from `currentWords` where there is no context. `flutter pub get` and every build make
the code for them from the `.arb` files. A new text goes into both files, with a description in the English one. A test
finds English texts that are left in the code. Put names of files into a sentence with `words.apart`, so that English and
Dhivehi do not get mixed up. Use `start` and `end` instead of `left` and `right`, except on the pages of a PDF, which are
never mirrored.

## Rules that are easy to break

- **Do not change pages with `pdfrx`.** Version 3.9.1 saves the wrong pages after reordering on native systems, and it
  cannot fill in forms. Use `lib/engine`.
- **After any change in `lib/engine/pdfium`, run `dart run tool/build_engine_worker.dart`** and commit
  `web/engine_worker.js`. A test fails if you forget.
- **Placed text is a picture.** Flutter shapes Dhivehi and Arabic correctly and PDFium does not, so text goes on the page
  as a picture. Form fields have the same limit: people can type anything, but saving stops when fields cannot show the
  letters, and the app offers to move the text onto the page. The check is in `lib/engine/pdfium/form_filler.dart`, and
  `lib/sign/field_text.dart` works out the place and size.
- **A field with a solid background covers what is on the page.** When something is placed over one, saving draws the
  field's look on the page and hides the field, so other apps no longer offer it for filling in.
- **Do not swap a picture through PDFium's page objects.** PDFium then writes the whole page again and loses its
  gradients and patterns. `saved_file.dart` swaps objects in the saved file instead, and the page stays as it was.
- **Text on a page is edited without PDFium's page objects, for the same reason.** `page_stream.dart` reads the
  instructions of the page and `page_editor.dart` takes out only those that draw the line. PDFium says what they draw
  (`page_items.dart`), and the two must count the same things on the page, or the page cannot be edited. The new line
  goes on top as a picture. `written_line.dart` puts its words over that, unseen, so that search finds them, and marks
  the part of the page with the text and its look, so that the line can be typed in again. When the line goes, the font
  of the unseen words has to go too, because it says which letters they were. `page_leftovers.dart` then takes the same
  words and pictures out of the rest of the file: descriptions for screen readers, named lists, and unseen words over a
  scan. `unseen_texts.dart` finds the copies of a line that nobody sees, over it, elsewhere or beside the page. Those in a
  nested drawing stay, and `leavesWords` says so. `Borrowers` in `page_leftovers.dart` finds old drawings and fonts that
  borrow a picture from the list of a page, because the page itself does not show that. `page_links.dart` takes off a
  link whose words went or say something else, and never a comment or a form field. Think of all this when a new kind of
  thing can go. `test/fixtures/edit`
  has a list of what is on each sample page (`.json`), which the tests of the Swift app read too.
  `WRITE_EDIT_FIXTURES=1 flutter test test/engine/edit_test.dart` writes it again.
- **When it is not clear whether texts are one line, they stay two.** A PDF only says where each text stands.
  `page_lines.dart` looks at the room between them, at lines between them, and at what starts in the same place above
  and below, or ends there when it is a number. A line taken for two is a small nuisance, but one that reaches into the
  next column or cell loses words there. A sign that the file does not explain, such as a box to tick, is always a line of
  its own, because typing cannot bring it back. For the same reason a line ends at a raised or lowered text. Wide room in
  one text, such as a row of a bank statement, is kept as several spaces.
- **Try each change in how lines are read with Dhivehi.** PDFium gives a letter and its vowel sign to one of the texts
  that draw them, in any order, and says nothing of a space that is a text of its own. `page_lines.dart` finds both by
  their places. It also turns brackets and quotation marks that come after a word from right to left, and the letters of
  some Arabic shapes. `turnBack` and `orderShapes` undo that. `test/fixtures/edit/dhivehi.txt`, `signs.txt` and
  `numbers.txt` have the lines that Chrome and LibreOffice wrote into the files beside them, and `edit_lines_test.dart`
  reads them back.
- **A line that is read must look the same when it is drawn again.** Otherwise a change in one word turns a date or a phone
  number around that nobody touched. `_inOrder` in `page_lines.dart` undoes the rules of Unicode for text in two directions
  (UAX #9). After Arabic and Dhivehi words 2026-03-12 is seen as 12-03-2026, but not after Hebrew ones. To try a change,
  let Chrome and LibreOffice write some hundred made-up lines with numbers and brackets, and compare how each line and what
  was read would look.
- **What the app writes down about a changed line is read by three programs:** this version, older ones and the Swift app.
  In `written_line.dart`, add a new entry for something new, as `/Runs` for bold words and colours, and never change what
  `/Look` and the others hold.
- **A page is tried out when it is read.** `readEditableItems` in `page_editor.dart` changes a line in a small file of its own,
  so that a page that cannot be changed says so before the work. A new reason for refusing a page belongs in that try too.
- **Which way a line goes, and on which side a number stays, also depends on its neighbours:** `waysOf` in `page_lines.dart`. It
  counts how many begin or end at the same place. Try a change there with lines of both directions.
- **Never write to the bytes of an open file.** Edit sends a file to the engine once and then only its number, which it
  knows from the bytes object (`pdfium_editor.dart`). `kept_file.dart` on the other side lets go of the file after 20
  seconds, and when another tool needs the memory. Then it is sent again.
- **A small file can be made to keep the app busy for hours.** In `lib/engine/pdfium`, do not look at everything on a page
  for each thing on it. A page with more than 20,000 texts and pictures or 5,000 lines cannot be edited. Where such a look
  is needed, `unseen_texts.dart` and `page_links.dart` count what they compare, and refuse the page above a limit.
  `TooMuchInStream` ends it before PDFium reads such a page, which can take longer than all the rest.
- **Locking the answers of a form never goes through PDFium's own way,** which writes the pages again. `form_locker.dart` adds
  instructions behind those of the page, which draw the looks that the fields have in the file. A field whose look borrows
  its fonts from the form, or has none, becomes a picture. The fields and all that they hold go, and so does what points to
  them. Each page is compared with how it looked. Only the saved or shared copy is locked. The open file stays a form, and
  stays open when the person was about to close it. A field that only shows on paper becomes a stamp.
  Fields for certificate signatures stay. The author has to allow changes, not only comments. All pictures of one
  file share a `PictureRoom`, which counts them before they are drawn and makes later ones less sharp, and each is packed at once. A field that only shows on
  paper and has an unusual look stops the work, because nobody would see that it is missing. `new_objects.dart` has what this and Edit share, such as new parts of a locked file.
- **PDFium ends the whole app on some pages it cannot read.** Ask `canRead` in `open_pdf.dart` before moving pages. It also
  refuses, without an error, to delete such a page, so `document_arranger.dart` copies the others to a new file instead.
- **Never leave work without a question.** A window that holds work sets `canPop` to false in its `PopScope`. Then the way
  back asks, and so does a file that another app sends.
- **Old work goes only after its notice was seen.** `draft_stay.dart` has the rule: a notice counts after five seconds in
  sight without a break, and new files that were never saved never go by themselves. Neither does work of which nobody can
  read whether it was saved. Tests set the time with `draftClock`.
- **Done does not go on in silence when the work is not on disk.** `keepNow` gives the reason, and `_takesRisk` in
  `file_view.dart` asks first.
- **An address in a PDF is a stranger's.** Every link goes through `openLink` in `lib/core/open_link.dart`, which lets only web
  and mail addresses pass, and the reader shows the site and the address before it opens. The app itself loads nothing.
  The line under the mouse (`link_address.dart`) can be cut short, so it never takes the place of that question. Whatever
  is cut, such as an address of a million letters, leaves out what stands before the real site and keeps the end of a long
  name, which says whose site it is.
- **`assets/contact.txt` stays empty here.** The owner's address belongs only in the finished app, so the job that signs the
  Android app writes it into this file of the bundle (`put_in_contact` in `tool/play_store.py`). Without an address "Contact
  us" opens the public page for problems. A test fails when the file here is not empty.
- **Android does not tell the app what name a person gave a copy.** `file_picker` returns a path that is often only a
  number, so `SavedName.kt` asks for the name. `saveCopy` returns that name, and null when nothing was saved.
- **Android may stop the app behind its own windows.** `MainActivity` remembers which are open. A file that was chosen then
  comes in like one from another app, by `IncomingFiles`. A file that was to be saved is only told, because its contents
  are gone, and `SavedName` deletes the empty file that the window has made. The package has `retrieveLostData` for the
  first, but it holds up all other files while a slow one is copied.
- **Only the number of a recent file is left with Android** to find the file in sight again (`file_in_sight.dart`). A file
  that another app sends at the same moment comes first.
- **The shortcuts on Android's icon are set while the app runs,** not in the manifest. Their words follow the language of the
  app, which can differ from that of the phone, and Android closes the whole app before it opens a fixed one.
- **Of the files that were open last, a computer keeps only their numbers,** in `open.json` beside the list of recent files.
  Files that are not in that list, new files and files with unsaved work are never in it. The app offers them and opens
  none by itself. Every window on Windows and Linux is an app of its own: the first one holds `open.lock`, and the others
  neither offer nor keep files until it is gone.
- **Windows and Linux start the app anew for a shortcut on the icon,** with `--shortcut=` and its name. Only what
  `IconShortcut.among` knows counts. A start with a file or a shortcut costs the offer of the last files nothing.
- **The person's details are kept only when they ask for it,** with "Remember" in the tool for signing. Nothing that is typed
  is kept by itself. They are in `details.json` in the app's private folder, and never in a browser.
- **Every photo that becomes a page goes through `askForPhotoPages`,** and `openSourceFiles` gets the answer. While that
  question is open for a photo from outside, whatever else comes in waits, because it would close the question.
- **Unpack every picture with `unpackPicture`,** which asks first whether there is room. A small file can hold one that takes
  gigabytes. HEIC photos need that question before Flutter sees them, because Android unpacks them before it tells their size.
- **Only Android has a `restorationScopeId`.** With one, the first frame is empty, and what counts on the first frame, such
  as the language of the texts for Windows, comes too early. `test/start_test.dart` starts the app as a real system does.
- **A hint for beginners goes for good** once the person has done it: `knowsSigning` in `reading_memory.dart`.
- **Whatever the app newly keeps on the device belongs in `kept_view.dart`,** where people see it and can delete it. It also
  belongs in `test/update/leave.dart`, which leaves it for the version after this one, and in `find_test.dart` beside it.
- **A stored language of null means that nobody has asked yet.** Whoever deletes settings must leave it alone, or the
  question comes again. Tests show the question with `asksLanguage`.
- **Do not put a `Localizations` inside another one.** It changes the language of the whole app for a screen reader.
- **A screen reader hears a change through a live region on Android, and through `sendAnnouncement` on computers.** From
  Flutter's code, neither way works everywhere.
- **Never write a password or an unlocked copy of a locked file to disk.** `lib/drafts` keeps locked files locked, and
  asks for the password again.
- **What an open tool has done to a file with a password is locked on the disk,** each file only once (`_lockOnce` in
  `draft_keeper.dart`), with `draft_seal.dart`: the content and the
  files of the tool, in files that end in `.locked`. The key is made by chance and kept beside it, locked with each password
  that opened the file. A file that opens without a password is not locked, also when its owner has one, because nothing asks
  for that one when the person goes on. When a password went, or nobody can tell whose the other locks are, later work gets a
  new key. `findSeal` makes it in another isolate, because the hash is slow on purpose. A new tool gets this for free when its work is in its `draft`.
- **Unfinished work never holds the words of the file.** A line, a comment or an answer that the person changed can keep some
  of its old words. `lib/drafts/old_words.dart` writes down only their places, and the file gives them back. A new tool with
  text has to do the same. `password_draft_test.dart` looks for such words in all that is kept.
- **A menu of Flutter opens behind the keyboard of a phone,** because it takes the whole screen for free. What opens while somebody
  types needs a place of its own, which `showMenuAboveKeyboard` in `lib/tools` gives it.
- **The number of a match changes while a search goes on,** because the search starts at the page in view and comes to the earlier
  ones later. `search_results.dart` goes by the match itself, and moves the list along when rows come in above.
- **Nothing in a tool may change the height of the pages while somebody scrolls or types.** The view then counts another page
  as the one in sight, and the two chase each other. Longer notices lie over the pages. `ToolPages.onLessRoom` tells when
  the keyboard has taken room, and only then may the page move to the line being typed.
- **Before moving the viewer, ask `PagesHandle.canMove`.** The viewer calls itself ready before it has laid out its pages.
- **An open file reads its older versions from disk.** Compare `Contents`, not bytes, and expect that reading can fail.
- **PDFium remembers fonts for as long as a document is open.** To check that a page still looks the same after a change,
  copy it to a fresh document before drawing it. A missing font is drawn as Helvetica, so that check does not see when
  Helvetica itself is lost. After PDFium writes a page again, `restoreLists` in `page_lists.dart` gives back what was
  dropped.
- **Passwords are added by our own code.** PDFium can only take one away. `password_writer.dart` lets it do that,
  `pdf_rewriter.dart` then locks every string and stream of that plain file, and `protection.dart` and `aes.dart` hold
  the method of the PDF 2.0 standard. This counts on PDFium saving plain files with nothing packed together, so run
  `test/engine/password_test.dart` after an upgrade.
- **Changing a password would lift the author's limits.** `hasLimits` in `open_pdf.dart` keeps that from happening
  without the owner password. Keep it in front of any new way to save a file without its password. Whatever makes a new file
  from pages asks for the owner password too, and the engine refuses otherwise. `copyForPrinter` is the way to print a
  locked file.
- **Limits that cannot be read count as limits.** `PdfFacts.unknown` stands for a locked file that could not be looked at,
  and facts of null for an ordinary one. Arranging pages, changing them and commenting are three different permissions.
- **The web version may not load anything from another site.** Build with `--no-web-resources-cdn`; the page's
  Content-Security-Policy blocks the rest.
- **The Android app has no internet permission and the Mac app no network access.** The builds check this. Google's
  scanner library can bring in the internet and network state permissions, so `AndroidManifest.xml` removes both.
- **Read aloud only with voices that work offline.** Others send the text to a server. Each `Speaker` leaves them out.
- **Measure room as `480 * textScaler.scale(1)`, never as `textScaler.scale(480)`.** Android 14 and later hardly enlarge big
  numbers, so the second one misses large letters.
- **Files have no primary scroll controller.** The keys that turn pages are in `file_view.dart`. Whatever takes drags over
  the pages uses `ScrollThrough`, so that a touchpad still scrolls.
- **Recent files are told apart by `contentKey`,** a number worked out from the contents, not by name.
- **After an `await`, close a page with `closePage`** from `lib/core/close_page.dart`, never with `Navigator.pop`. When the
  person has closed it meanwhile, `Navigator.pop` closes the home page too, and the window goes empty.
- **Main buttons stay in sight.** Keep Save, Done and "Add to the page" outside scrolling lists. They were once out of
  reach in a small window or behind the keyboard.
- **GitHub builds run only while the repository is public**, because the minutes are then free. Keep that condition on
  every job, and do not use larger machines, which always cost money.

## The icon

A glass page with a pen, on red. The owner chose it on 27 December 2026. Do not edit the finished pictures: change the
layers in `tool/icon` and run `python3 tool/icon/make_icons.py`, which also draws the icons of the Swift app. The
background on Android is `drawable/ic_launcher_background.xml`. The flat layers in `tool/icon/layers` can go into Apple's
Icon Composer on a Mac, which adds Apple's own glass. That has not been done.

## The colours

The app has the red of the icon, on greys without a tint. The owner chose it on 28 December 2026. In the shared app the
colours are in `lib/core/theme.dart`, in the Swift app in `Assets.xcassets`. Because every ordinary button is red, two
things look different on purpose:

- In a question that deletes something or throws it away, only that button is red, and it has a sign. Use
  `DeleteButton` and `PlainButton`, or `deletes:` of `askYesOrNo`.
- What is wrong is amber with a warning sign. Use `ProblemText`, also as the `error` of a text field.

The colours that people choose for highlights, notes and pens are their own, and stay as they are.

## Checking a change

On the owner's Mac, leave whole suites, builds and simulators to GitHub: see "The owner's rules".

```sh
dart format lib test integration_test tool
flutter analyze
flutter test
flutter test integration_test -d linux   # or macos, windows, or a device from `flutter devices`
```

On Linux without a screen, the last one is `xvfb-run flutter test integration_test -d linux`. For the engine in Chrome,
see the top of `test/engine_web/run.mjs`. When the random taps fail, the message has the seed that repeats them.
`test/fixtures/engine/make_fixtures.py` makes the sample PDFs for the engine tests. A new main screen belongs in
`test/workspace/every_control_test.dart`. Tests of what fits call `AppTester.loadFonts` before the app starts, because
every letter is a wide box otherwise. Dhivehi words with large letters are the widest: try both together.

A test waits with `app.until` for the result of anything that uses the disk or PDFium, because a busy computer can take
seconds for it. A fixed number of rounds with `app.settle` is only enough for what the app draws.

`python3 tool/full_test.py --only pictures --before origin/main` shows only the screens that a change made different,
side by side. `python3 tool/update_test.py --before app-v1.0.0` updates from that version, with the code of both: run it with
the last release after a change to what is kept. These and `tool/ios_test_log.py` for the Swift app end in a few lines: read
those, not the logs. Do not test by hand what a script can: write the test.

`gh workflow run full-test.yml --ref main -f before=app-v0.2.0` starts all parts of `tool/full_test.py` on GitHub, and
`-f only=pictures,taps` only some. The results are on the page of the run, and the sheets to look at are in its
download `full-test-pictures`.

The whole suite takes about 12 minutes. To save time, run it in parts at once, each in its own `git worktree`, never two in
one folder. Worktrees share one `git stash`, so commit instead.

On GitHub, `checks.yml` runs on every pull request and on `main`. The phones go first: the Swift app on iPhone and iPad
(`ios-native.yml`), and the shared app on Android. Mac, Windows, Linux and the web start only when the phones have passed.
`build.yml` checks and builds the shared app, with its tests in four parts at once, and `try-out.yml` uses the real app. On
Android, `tool/try_android.py` then hands it a photo, uses its shortcuts, saves under another name and stops it in the background
and behind the windows for choosing and saving. A newer push ends the older checks of the same branch. Merge only when
"Everything passed" is green, and the scans too. Mark the pull request as ready and move `main` forward to the same commit, with
`git push origin <branch>:main`, after merging `origin/main` into the branch if needed. The merge button on GitHub can write the owner's
address into the commit. Since 1 January 2027 a rule protects `main`, for everybody: GitHub takes only a commit on which "Everything passed",
`keys` and `libraries` have passed, and refuses to delete `main` or to force a push. A plain push of a branch skips `libraries`, and GitHub may
count that as passed, so look at the run of the pull request. The run on `main` after a merge repeats the same checks, and can end red only because no Mac was free: that happened
on 31 December to 5fa883d and 9507592, which had passed in their pull requests. The finished apps are kept for five days at the bottom of each Checks run.

Three failures there are not faults in the app. "The job was not acquired by Runner" means that GitHub had no free Mac, and
"429 Too Many Requests" means that a download server was busy. Run those jobs again later. The
simulator of an iPhone sometimes never starts the app, so the try-out ends that wait after 13 minutes and starts it again,
twice at most.
Android 7 sometimes hung while adb handed the app over, so the try-out makes adb copy the file first. If the app is still not
installed after 12 minutes, the phone starts again for one more try, and the log says so in a warning.

When GitHub has no free Mac, `tool/mac_checks.sh tests 11` tries the Swift app of pull request 11 on a Mac that the owner lends.
Ask the owner first. It is an earlier answer and replaces no check on GitHub, before a merge or a release.

`safety.yml` looks for leaked keys in every commit, and for known holes in the libraries of both apps. When it fails,
[RELEASING.md](RELEASING.md) says what to do.

## Before a change is merged

Somebody who did not write the change looks at it once, when it is finished and not after every step, with the eyes of
four people:

1. **An outside reviewer** who has not seen it before: what is wrong, unclear or unproven?
2. **A professional developer:** faults, missing tests, needless code, speed, and the rules above.
3. **The owner:** does it do what was asked, cost nothing to run, need little upkeep and bring no legal or store trouble?
4. **The person who has to sell it:** would a new user understand it and want it, and does every text say only what is true?

Fix bugs and clear faults at once, with a test, and look again at what you fixed. Do not build the other ideas. Send the
owner one short list, the best first, with what each gives the users. New features and visible redesigns wait for the owner's
choice, with a mockup where it helps.

## Releasing

`python3 tool/release.py 1.0.0` starts a release, and says what is still to do. [RELEASING.md](RELEASING.md) has the steps:
the scans, the full test, a security review by somebody who did not write the code, and the checks after 30 minutes and 24
hours. The script refuses to go on without them. Testers get a version without a yes of the owner. The public never does:
the owner gives that yes on GitHub, and an agent never presses it.

After a change to one of the release scripts, run `python3 tool/release_test.py`.

## Known limits

- In the Swift app, a signature that was typed in looks coarse on the screen. In the shared copy it looked fine. The cause is not
  known yet. To repair in its next version.
- The screens go by the limits that an author has put on a file. The engine itself only keeps pages of a limited file from
  going into another one. After the owner password is typed inside the arrange or sign tool, undo brings the limits back.
- What the person deletes in one window, another open window may go on showing until it looks again. A file that is open
  there can write its place and bookmarks again.
- On Android, replacing a file needs room for it twice, and a full device can leave the replaced file cut short, with a
  message. A new file is deleted when saving it fails.
- In one-page view a page that is only a little larger than the screen can move once when the bars come and go. When a phone
  is turned upright while they are hidden, the page sits 40 points too low until the next tap.
- When Android stops the app while a file is chosen for a tool, the PDF opens as one of its own, without the tool, and a
  picture only after a question.
- A form whose fields have no look of their own cannot be locked when those fields cover more than about ten whole pages
  together.
- A file whose pages have a `UserUnit`, as very large drawings do, gets less small than it could.
- Unfinished work comes back without its undo steps. Choices in a panel and a list of files to combine do not come back,
  and neither does work on files over 300 MB. Work that grows past that leaves the last draft that fitted. In a browser
  nothing does.
- On Android a file from another app may take a twelfth of the phone's memory, but one that is chosen inside the app may
  be larger, at the risk that the phone stops the app.
- Items on hundreds of pages take long to save, because PDFium goes through the whole file for each page: 800 pages took
  16 seconds, 3,000 took 102.
- A few changed bytes inside a page are not noticed as damage. PDFium's own sign for a repaired file is not used, because
  whole files set it off too.
- When pages of a form are deleted, PDFium cannot always remove their answers from the form's hidden data. The app then
  asks whether to keep the form or to leave the answers out, which makes the copy an ordinary PDF without fields.
- PDFium spoils packed document information (XMP metadata) when it saves, and in a file with a password it writes that
  part unlocked. Only `setPassword` repairs the first. The others in `lib/engine` still have both.
- Passwords can have letters of Latin, Greek and Cyrillic. The standard's rules for right-to-left scripts refuse most
  Dhivehi words, and apps differ in how strictly they follow them, so the app refuses such passwords.
- One undo removes everything typed into a form field, not one word.
- Making a file smaller leaves some pictures as they are: black-and-white ones, those with a list of colours or with
  colours for printing (CMYK), and those that are also in a note or a pattern.
- Edit cannot reach words and pictures inside a drawing that the page only refers to (a form XObject). Lines that are
  not level can only be deleted. A changed line has the closest letters of the
  device, and is a picture with unseen words over it. Search can miss a phrase in a changed line that goes from
  left-to-right to right-to-left words or back, because PDFium puts such parts in its own order. It finds the words on
  either side. Words that a file keeps somewhere else, such as in its title, bookmarks or attachments, stay there. A
  page with more than 32 MB of instructions cannot be edited. Cells of a table with no more room between them than words
  have, and nothing drawn there, are still one line. A screen reader hears the words of a page twice, once
  from the viewer of `pdfrx`.
- Small faults in Edit: brackets with only a number in them after a Dhivehi word in an English line can turn around in rare
  files. Chrome writes none of those. A Dhivehi line with more English letters than Dhivehi ones is taken for an English
  line when the lines around it do not show where it begins. `releases/app-0.2.0.md` has an older list under "Still broken".
- Whole numbers that are all as wide as each other, such as 100 above 200, do not show on which side they are aligned. A changed
  one keeps its left edge. Amounts such as 12.50 keep the right one. Section numbers such as
  1.10 above 1.11 count as amounts.
- A file can show a short flash when it opens again. On a phone that lies on its side, the line that was tapped can be out of sight
  for about half a second, until the keyboard is there.
- Bold words and colours stay with what is typed in one place at a time. A text that is pasted over several looks gets the
  usual one.
- Cropping hides the rest of a page. It is still in the file.
- Comments, drawings and highlights need a tap or a click. The corners for cropping take keys, but no actions of a screen
  reader.
- On Windows, a PDF from File Explorer opens a second window of the app. A Microsoft Store package would bring its own
  "Open with" entry, so the switch and the help about it are hidden there.
- When the system stops the app in the middle of a scan on Android, the scanner's pictures stay in the app's cache, where
  the page of what the app keeps does not count them.
- A screen reader hears links on a page without a name, because the viewer of `pdfrx` gives them none.
- Changing a file of 300 MB takes about 3 GB of memory. The question about too little memory comes when a tool opens and at
  Done, only on Android and Linux. It does not come for files that are combined. `integration_test/speed.dart` measures speed and memory.
- PDFium gives the letters of many Arabic and Dhivehi words in the wrong order. `inReadingOrder` in
  `lib/read_aloud/reading_text.dart` repairs this for reading aloud. Search does not use it yet, so it misses such words.
- `flutter_tts` has no Swift package and uses the old Kotlin plugin. Flutter warns that later versions will refuse both.
  Then replace it behind `Speaker` in `lib/read_aloud/speaker.dart`.
- The limits that people notice are under "Good to know" in the README.

## What is left, in order

1. Try the app on a real Android phone, an iPhone, an iPad, a Mac and a Windows computer. Include large, scanned, damaged
   and password-protected files, Dhivehi and Arabic text, printing, sharing, reading aloud, and a screen reader.
   Scan once with a release build on Android 14 or later, where the scanner has never run without the internet permission.
2. Open saved, filled-in, signed and commented files in other PDF apps, Apple Preview and Safari.
3. Before the next Android version, have the secret `CONTACT_EMAIL` saved in the environment `play-testing`, and ask the owner right
   before. It was missing for 0.2.0, so "Contact us" opens the public page for problems there. In `testflight` it is saved.
4. Prepare the stores: "Setting up once" in [RELEASING.md](RELEASING.md), an installer package for Windows, a Snap for Linux
   (Flathub takes nothing that an AI wrote), pictures and texts. Draft pictures and English texts for Google Play exist, outside this repository.
   They still need Edit and pictures of a tablet. The keys for the Microsoft Store are not set up.
   Ask the owner which smaller points must be settled before the first store release.
5. The owner reads the Dhivehi texts of both apps, which an AI wrote: `lib/words/words_dv.arb`, and `Localizable.strings` in
   `ios-native`. Testers may have them as they are. No public release before that.
6. Before the first release on Mac, the web, Windows or Linux, bring PDFium to the build that Android uses: on the
   Mac, on the web, and the one for printing on Windows and Linux. The places are under "Security review" in [RELEASING.md](RELEASING.md). Then do the full test and the review for those systems.
7. Check the whole app for ease of use on each system, as somebody who opens it for the first time. The owner asked for it.
   The review of 0.2.0 did this for Android only.
8. Try the switch for File Explorer on a real Windows 10 and Windows 11, and the page of default apps that it opens.

## Waiting for the owner

Nothing here stops the faults under "Known limits" from being repaired, or the approved work below from being built.

- Try Android 0.2.0 on a real phone, and look whether the stores show any crash reports, which only the owner can see. Start with
  a real Dhivehi letter: change a line, save, and open the copy again. It is best to have that before the next Android version.
- Have the name checked in the official trademark registers and the stores. Nothing goes public in a store before that.
- Decide whether an older repository and the left-over branches of this one may be deleted. Until then, delete none of them.

## Approved by the owner, not built yet

The owner chose all of this on 1 January 2027, so none of it needs another yes. Phones come first. Each change still gets its
tests, its review and its checks. Take an entry off this list when it is on `main`.

Swift app:

1. Search inside all saved PDFs.
2. Crop each page differently.
3. Type again in a line that was changed in the shared app. Today the Swift app can only delete such a
   line.

The Swift app only, because the shared app has them on `main`:

1. In Edit, warn when a longer line runs into the next column.
2. In Edit, say at once, not at Done, that a page cannot be changed.
3. Show the search results as a list.
4. Remember the person's name and details for the next form. Only the signature is kept there today.

Moving, resizing and replacing pictures is agreed for later, after text has proved itself.

## Ideas that nobody has chosen

Do not build these before the owner picks them. Asking for a rating in the Swift app was offered and not chosen. New ideas from
reviews go here.
