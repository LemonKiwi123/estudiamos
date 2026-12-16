# Estudiamos for iPhone and iPad

The whole web app (`StudyCards`) ships inside the iPhone app and runs offline in a web view, like the Android version.
Nobody needs to own a Mac: `.github/workflows/ios.yml` builds it on one of GitHub's.

- `Sources/`: the iPhone app itself (Swift): the web view, saving files, question boxes, and Apple's speech recognizer for Say it!
- `Sources/PCLink.swift`: talks to Estudiamos on your own PC (Settings → Phone & sync), and scans its QR code
- `project.yml`: the project's settings; XcodeGen makes the Xcode project from it
- `prepare.js`: copies the web app in, sets the version and makes the icon
- `tests/`: checks and screenshots that run inside the app on a simulated iPhone, and a sync with a real Estudiamos server

To build: on GitHub open **Actions → iPhone test build → Run workflow**. The screenshots and test results are attached to the finished run.
This build is for the simulated iPhone only. It isn't signed and can't be installed on a real one.

To send the real app to Apple: **Actions → iPhone upload to Apple → Run workflow** (`.github/workflows/ios-upload.yml`).
It needs an Apple developer membership, the app created in App Store Connect, and the four secrets listed at the top of that file.
The text for the App Store page is in `docs/app-store`.
