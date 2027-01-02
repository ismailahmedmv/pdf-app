# Releasing a version

For the shared app (`app`) and the Swift app for iPhone and iPad (`ios`). The first test versions went
out with these steps on 29 December 2026. Nothing has gone to the stores' public yet. Correct the steps as you learn.

Never write a leaked key, or how to abuse a weakness that is still open, in this repository, a pull request or a build log.
Everybody can read them. Tell the owner in private.

## The steps

One command takes a version all the way. Run it again after each step, and it goes on where it is:

```sh
python3 tool/release.py 1.0.0        # both apps. Add app, android or ios for only one
```

1. **The first run** raises the version everywhere and makes the records `releases/app-1.0.0.md` and
   `releases/ios-1.0.0.md`. Merge that. Every check must pass.
2. Do the full test below. Fix what it finds and repeat the parts that failed.
3. Have the security review done on the same commit.
4. Write both results in the records, with a text for the stores under "What is new" (at most 500 letters, true, and without
   anything private) and the rollback for each store. Merge that.
5. **The second run** starts "Release to testers" on GitHub. The same is behind the button: Actions, Release to testers,
   Run workflow. It stops when a record is missing or a Block, when the app or a release script changed after the commit
   that was checked, or when the checks after the last release are not written down. Then it repeats every scan, test and
   try-out on this exact commit, packs, signs, sends, and sets the tags `app-v1.0.0` and `ios-v1.0.0`. This needs no yes
   of the owner.
6. Do the checks after 30 minutes and after 24 hours with the testers' version, and write them in the record.
7. **`python3 tool/release.py 1.0.0 --to stores`** starts "Release to stores". It checks all of it once more and that
   nothing changed since the testers got it. Then it waits for the owner's one yes: "Review deployments", "Approve and
   deploy" on the page of the run. **An agent never presses that**, whoever asks. The yes also covers the next step and a halt.
8. Do the checks after 30 minutes and after 24 hours again, with the version from the stores. Write them behind "Live after
   30 minutes" and "Live after 24 hours". Then start "Release to stores" with the step `everyone`.

`--to rehearsal` does the whole of step 5 except signing and sending. It needs no key and no record. A change to the release
scripts rehearses the packing by itself.

If one job fails for a reason outside the app, such as no free Mac, press "Re-run failed jobs" on the same run. A new run takes
the next build number. The tags come from GitHub's own token, which
starts no other workflow. So `safety.yml` runs inside the release, and by itself only for a tag that somebody sets by hand.

**Build numbers** are short, as in 1.0.0 (1). The job that tries the key asks the store which number comes next:

- iPhone and iPad: 1, 2, 3, and from 1 again with each new version.
- Mac: 1, 2, 3, and on through all versions, because Apple refuses a lower number there even for a new version.
- Android: the same as the Mac, because Google never takes a number twice. Its users see only the version.

If a store says that a number was used although it does not list it, press "Run workflow" and give a higher one under "Only when
a store says that a build number was used already".

**Fewer and bigger versions.** Collect finished changes and send them to the testers together. A version for one repair is only
for something serious, such as a weakness, a crash or lost data.

`android` sends the shared app only to Google Play's testers, after the same records and checks. It repeats only the checks of
Android, because the other systems had theirs before the merge and do not go out with it. It sets the tag `app-v1.0.0`
too, so the Mac and the others get their first build with the next version.

**When Google wants the first bundle by hand.** The upload then fails, and no tester gets anything. The signed bundle waits
in a draft under Releases, which only people who may write to this repository see. The owner downloads it and uploads it in
Play Console, Testing, Internal testing. Then delete the draft without publishing it, set the tag `app-v1.0.0` on the commit
of that run, and do not run the failed job again. From the next version on, the script sends it.

An urgent fix need not wait 24 hours. Write why in the line, such as "Stopped after 2 hours, repaired by 1.0.1".

| System | Testers | Stores |
| --- | --- | --- |
| iPhone and iPad | TestFlight | App Store, updates in parts over 7 days |
| Mac | TestFlight | Mac App Store, the same |
| Android | Google Play, internal testing | Google Play, updates to 10% first |
| Windows, Linux, web | Downloads at the bottom of the run, for 30 days, for people with a GitHub account | Not made yet: there is no package for the Microsoft Store or the Snap Store, and no place for the web version |

**State on 1 January 2027:** 0.1.0 (1) is on TestFlight for iPhone and iPad since 29 December. Android 0.2.0 (2) followed
0.1.0 (1) into Google Play's internal testing. Google took all bundles from the script. Sending the Mac app, and everything
in `stores.yml`, have only been tested against a stand-in for Google and Apple. Watch the first real run of each closely.

What the first releases taught:

- Two releases never run at once. The second one waits until the first has ended, also when that waits for a Mac. If
  Android is more urgent, start it first: it needs no Mac.
- GitHub had no free Mac for hours, and dropped jobs. "Re-run failed jobs" on the same run goes on where it stopped.
- A broken download can stop the packing. Look at the log, and if the app is not the reason, re-run that job once.
- Flutter can lose a busy emulator right after the app starts: "Connecting to the VM Service timed out", with 0 tests passed.
  No test has run then, so re-run that job once too.
- After the sending, "Try the keys" names the next build number. If it went up, the store has the build.

## Setting up once

Only the owner can do this. Do it in this order: an environment that every branch can use must never hold a key.

1. **Names.** Choose the public name, run `tool/set_app_name.dart`, and change `APP_DISPLAY_NAME` in
   `ios-native/Config/App.xcconfig`. Change the name in `PRIVACY.md` by hand. Nothing in the scripts holds it.
2. **Environments.** In Settings, Environments of this repository, make `testflight`, `play-testing`, `stores` and
   `owner-yes`. In each, under "Deployment branches and tags", choose "Selected branches and tags" and add only `main`. In
   `owner-yes`, turn on "Required reviewers" and add the owner. It holds no key. The release stops when any of this is missing.
3. **Apple.** Join the Apple Developer Program. At developer.apple.com, under Identifiers, register the explicit App ID
   `app.candorpdf` without extra capabilities. In App Store Connect, make one new app: platforms iOS and
   macOS, primary language English (U.S.), that bundle ID, SKU `pdfapp`, full access. In TestFlight, make an internal group with automatic distribution. Under Users and
   Access, Integrations, make a team key with the role Admin, because Apple signs only for that role. Apple keeps the
   certificates, so there is nothing else to look after.
4. **Google.** Open a Google Play developer account and make the app. Clone this repository in Google Cloud Shell and run `tool/setup_play.sh` there: it lets
   in only these jobs, without a key file, and prints four values. In Play Console, Users and permissions, invite the
   two accounts it made, for this app only: `pdf-app-play-testing` may release to testing tracks, and `pdf-app-stores` may
   also release to production. Make an upload key with the alias `upload` and one password for the file and the key. Google
   may want the first bundle by hand, see above. Then make the list of internal testers.
5. **Keys.** Add them under "Environment secrets" of the environment, never under "Secrets and variables", where every
   workflow could read them. Never put one in a file, a chat or a log.

| Secret | What it is | Environments |
| --- | --- | --- |
| `ASC_KEY_ID`, `ASC_ISSUER_ID` | The two IDs next to the key in App Store Connect | `testflight`, `stores` |
| `ASC_KEY_P8` | The whole text of the `.p8` file | `testflight`, `stores` |
| `APPLE_TEAM_ID` | Ten letters and digits, under Membership at developer.apple.com | `testflight` |
| `CONTACT_EMAIL` | The address that Settings shows for questions. The job that signs puts it in, so it is never in this repository, a log or a file of a run. Without it Settings shows the public page for problems | `testflight`, `play-testing` |
| `ANDROID_KEYSTORE_BASE64` | The file of the upload key, through `base64` | `play-testing` |
| `ANDROID_KEYSTORE_PASSWORD` | Its password | `play-testing` |
| `PLAY_WORKLOAD_PROVIDER`, `PLAY_SERVICE_ACCOUNT` | From `tool/setup_play.sh`, different for each environment | `play-testing`, `stores` |

   Then start "Try the keys" under Actions. It says within two minutes what does not work, and sends nothing. Every release
   does the same first. If you set up the way into Google without the script, the condition there may look at
   `assertion.ref` (it is `refs/heads/main`), but not for a branch in `assertion.sub`: for these jobs that ends with
   `:environment:play-testing`.
6. **Answers to give once,** in the stores: privacy, age, price, countries, texts and pictures, and what Apple asks about
   encryption. The Swift app already answers that last one in its `Info.plist`. The Mac app does not, because it has code of
   its own for passwords, so the owner decides. The answer then goes in `macos/Runner/Info.plist` as
   `ITSAppUsesNonExemptEncryption`, and Apple does not ask again.

What stays with the owner after that: the one yes for each public release, new agreements and forms when a store asks, and
paying Apple each year. A new personal account at Google must also have a closed test with 12 testers for 14 days before its
first public release. The scripts do not do that test: promote the build to closed testing in Play Console.

## The record

The record starts with these lines. A result is `Pass`, `Pass with notes` or `Block`.

```
Commit: the 40 characters of the commit that was tested and reviewed
Reviewer: who or which model, and that they did not write the code
Security review: Pass
Full test: Pass with notes
Not checked: what could not be checked, and why
Systems: Android, Mac, Windows, Linux, Web
```

`Systems` is only in the record of the shared app, and names those that had the full test. A release to any other stops. So
with only `Android` there, start `android`.

`tool/release.py` makes it with these lines empty, and with the lines for the checks after a release.

Below them comes one list: what works, what was fixed, what is still broken, and what was not tested and why.

## Scans on every change

`safety.yml` runs them. Both scanners are free, and their versions are fixed in that file.

| Scan | Looks at | Does not see |
| --- | --- | --- |
| Gitleaks | Every commit of every branch | Keys in a form it does not know |
| OSV-Scanner | The Dart packages, the libraries in the Android app, and Swift packages if there ever are any | PDFium, Flutter itself, Apple's and Google's own system parts, and the tools that only build the app |

**A leaked key.** Treat it as stolen: the owner makes it invalid first. Deleting it from the code is not enough, because the
old commits stay readable. A false alarm goes in `.gitleaksignore`, by the fingerprint that the log shows.

**A known hole.** Update the library. If there is no safe version, find out whether the app uses the faulty part. Only when
it cannot do harm here, add it to `osv-scanner.toml` with the reason and a date, at most three months away, on which the scan
will ask again. A hole can become known at any time, so this scan can fail on a change that did not cause it.

Before each release, raise both scanners to their newest versions in `safety.yml`. The job also checks each time that
OSV-Scanner still finds two known holes, so that a broken scan cannot pass.

When the scans were set up on 27 December 2026, neither had anything to put on such a list of known findings.

## Security review

The reviewer has not written any of the code. An AI reviewer is a separate helper in a new session, with Claude Opus. The reviewer changes nothing. Give the reviewer this text:

> Review the security of this app at commit COMMIT. Look at everything that changed since the tag of its last release, or at
> the whole app if there is none. Start with AGENTS.md. Do not change anything.
>
> Look for: damaged or hostile PDFs that crash the app, hang it, use up the memory or run code; file names and files from
> other apps that lead outside the app's folders; passwords and limits of a PDF that are lost, weakened or kept; private
> copies, logs or backups that hold more than the README says; anything that leaves the device; permissions; what the web
> page may load; text, links or scripts in a PDF that the app trusts; new packages, scripts and build steps, and whether they
> are fixed to a version or checksum.
>
> Compare the PDFium version with the security fixes in Chrome since then, because no scan does. The app has several
> copies: Android, Windows and Linux use the one in `third_party/pdfium_dart`, whose `pdfium_archive_integrity.dart` has the
> version. The Mac's is in `Package.swift` of `pdfium_flutter`, the web's comes with `pdfrx`, and printing on Windows and
> Linux uses the one that the package `printing` downloads.
> Do the same for Flutter.
>
> Answer with Pass, Pass with notes or Block. Block when somebody could run code, read or lose a person's files, get past a
> password, or make the app send something. For each finding give the file and line, how it could be abused, how sure you
> are, and the fix. Then say plainly what you could not check.

A Block stops the release. Fix the finding, add a test, and have the reviewer look again at the new commit. Only the owner can
decide that a finding was wrongly called a Block, and the record then says so.

## Full test

On every system the app is on, with made-up documents only. Two scripts do what needs no eyes. They end in a few lines, so
read those and never the logs: `PASS` needs nothing, `LOOK` names what to look at, and `FAIL` says what broke.

```
python3 tool/full_test.py --before app-v1.0.0          the shared app, on this computer, about an hour
python3 tool/ios_test_log.py start                     the Swift app, on a Mac at GitHub, about an hour and a half
python3 tool/ios_test_log.py <run> --before <run>      what came out of it
```

The first one also runs on free Linux computers at GitHub, one for each part at the same time:
`gh workflow run full-test.yml --ref main -f before=app-v1.0.0`. The results are on the page of the run. Read them also when
everything is green, because a green part can name something after `LOOK`. The downloads stay for five days: the logs, the
sheets in `full-test-pictures`, and in `full-test-files` the saved PDFs, for a try in other apps. Give `-f only=taps` to
repeat one part.

`--before` takes the last version that was released, or a run of it. Then only the pictures that changed are put side by
side, on a few sheets, and the part `update` starts from that version. For the pictures of the Swift app, give the run of the
checks of this commit and that of the last version. After a failure, repeat only that part: `--only taps`.

| Part | The scripts do | Still to do for a release |
| --- | --- | --- |
| Unit and screen tests | All of them run at GitHub for every change, and `code` asks whether they passed | Nothing |
| A walk through every screen, button and setting | `try-out.yml` opens, fills in, signs, arranges and saves on every system. `TryOutTests.swift` opens the screens of the Swift app | Only what is new and has no test yet. Better: write the test |
| Pictures of every screen, light and dark, normal and large text, Dhivehi | `pictures` fails when something does not fit, a button has no name or is too small, or text is hard to read | Look at the sheets: nothing cut off, crowded or odd |
| Random taps | `taps` does 2,000 things in each layout, three times, with new numbers each time. The Swift app has 200 seconds for each of three files | Nothing |
| Accessibility | The names, size and contrast in the shared app, and Apple's own check in the Swift app. Only new notes are told | Use the app with a screen reader and with a keyboard only |
| Speed: start, scrolling, a PDF of 1,000 pages and one of 300 MB | `speed` measures this version and the one before on the same computer. The Swift app is compared with its usual times | Try both files on a real device |
| Update from the version before | `update` lets the code of the old version leave files, settings, a signature and unfinished work of every tool, also of a file with a password. This version must find all of it and finish each work | On a real Android device, install the old version from Google Play, open a file, leave work unfinished and change a setting. After the update all of it must still be there |
| The core: open, edit, sign, fill in, scan, Dhivehi text, save, share | The engine tests, and `try-out.yml` for part of it | Scan with a real camera, share, print |
| Saved files in other apps | `files` opens every file of the engine tests in qpdf, Poppler and MuPDF | Open some in two apps that people use, and compare the pages, text, fields and comments with the original |
| The icon next to others, when it is new | Nothing | Look up "PDF" and "sign PDF" in the App Store and on Google Play, and compare the icon with the first 20 of each, at the size of a phone. Tell the owner before the release if one is very close |
| Crashes and hangs from testers | None: the app sends nothing | Ask the testers, and read the reports in the stores' own pages |

When a note or time of the Swift app is fine as it is, `python3 tool/ios_test_log.py <run> --accept` remembers it.

Then three separate reviewers, none of whom wrote the code: a **critic** who looks for anything wrong or annoying, one for
**movement and animations**, and one for **speed**.

Lost or changed contents of a document, a crash in the core, or a screen that cannot be used is a Block.

## After the release

The app sends nothing to us. So the only signs are the stores' own reports, reviews, messages, issues here, and what we see
when we install it. The stores' reports come late and only from people who agreed to share them. "No reports" after 30 minutes
therefore proves little, and our own try is what counts then.

**After 30 minutes**

- The store shows the right version, name, pictures and price. If it is not there yet, count the 30 minutes from when it is.
- Install it from the store as a new user, and as an update over the version before. Old files, bookmarks and settings are
  still there.
- Open, fill in, sign, save, and open the saved file in another PDF app.
- Android asks for no permission that the version before did not have.
- For the web: load the page fresh, and look for errors in the browser.

**After 24 hours**

- Crashes and hangs are in Google Play Console, App Store Connect and Partner Center. Ask the owner what they show, and compare
  with the version before. If nobody looked, write that in the record.
- Read every new review, message and issue.
- Run the scans on the tag again: Actions, Safety, Run workflow.
- Only then let more people get it. Write in the record what was found.

**Stop or roll back at once when**

- a document is lost, damaged or saved with other contents, even for one person and not yet explained;
- the app sends anything, or shows a file, a password or a key to somebody else;
- it does not start, or a step of the core fails, on any system it is offered for;
- an update loses files, bookmarks or settings;
- the same crash is reported by three people, or crashes are clearly more frequent than in the version before;
- a leaked key or a serious weakness is found in this version;
- a store warns about it.

Anything smaller goes in the next version. Stopping a rollout is safe and can be undone, so when in doubt, stop first and
look afterwards. It still changes something live, and the owner's yes in step 7 covers it. Start "Release to stores" with the step `halt`: it stops
Google Play and pauses the App Store. It cannot stop a first release, because that does not come in parts.

**How to roll back**

No store can take a version off a device. People who have it need a new, higher version with the old code or the fix.

| Where | Stop | Go back |
| --- | --- | --- |
| Google Play | Release updates in stages and halt the stage. A full release can be halted too, but not the first one on a track | Halting a full release gives everybody else the version before. For the others, upload a higher version code |
| App Store | Release updates in phases, over 7 days. A phase can be paused for 30 days in total. Anybody can still update by hand | Submit a higher version and ask for a fast review. In the worst case remove the app from sale |
| Microsoft Store | Release updates as a gradual package rollout and halt it | Submit a higher version |
| Snap Store | Release with `--progressive`, or `--pause` it | `snapcraft release <name> <older revision> stable` |
| Web | Put the build before it back | The same. Keep that build at hand |

A first release has no version before and cannot be released in stages on Google Play. Offer it to testers or in one small
country first. These rules of the stores were checked in December 2026, so check them again before the first release.

After a rollback, write in the record what happened, and add a test that would have caught it.
