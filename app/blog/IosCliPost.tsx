import Link from "next/link";

const API_KEY_SETUP = `mkdir -p ~/.appstoreconnect/private_keys
mv ~/Downloads/AuthKey_ABC123DEF4.p8 ~/.appstoreconnect/private_keys/

# in ~/.zshrc
export ASC_KEY_ID="ABC123DEF4"
export ASC_ISSUER_ID="your-issuer-id"`;

const BUILD = `flutter clean && flutter pub get
flutter test
flutter build ipa --release`;

const VALIDATE = `xcrun altool --validate-app build/ios/ipa/*.ipa \\
  --api-key "$ASC_KEY_ID" --api-issuer "$ASC_ISSUER_ID"`;

const UPLOAD = `xcrun altool --upload-package build/ios/ipa/*.ipa \\
  --api-key "$ASC_KEY_ID" --api-issuer "$ASC_ISSUER_ID" \\
  --show-progress`;

const STATUS = `xcrun altool --build-status --delivery-id <delivery-id> --wait \\
  --api-key "$ASC_KEY_ID" --api-issuer "$ASC_ISSUER_ID"`;

const SCRIPT = `#!/usr/bin/env bash
set -euo pipefail

: "\${ASC_KEY_ID:?not set}" "\${ASC_ISSUER_ID:?not set}"
AUTH=(--api-key "$ASC_KEY_ID" --api-issuer "$ASC_ISSUER_ID")

# Never ship code that is not committed.
[[ -z "$(git status --porcelain)" ]] || { echo "Commit first."; exit 1; }

VERSION=$(awk '/^version:/ {print $2}' pubspec.yaml)
echo "Shipping $VERSION"

flutter clean
flutter pub get
flutter test
flutter build ipa --release

xcrun altool --validate-app build/ios/ipa/*.ipa "\${AUTH[@]}"
xcrun altool --upload-package build/ios/ipa/*.ipa "\${AUTH[@]}" --show-progress

git tag "v$VERSION"
git push origin "v$VERSION"`;

const EXPORT_OPTIONS = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN"
  "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>method</key>
  <string>app-store-connect</string>
  <key>destination</key>
  <string>upload</string>
</dict>
</plist>`;

const NATIVE = `xcodebuild archive \\
  -workspace MyApp.xcworkspace -scheme MyApp \\
  -destination "generic/platform=iOS" \\
  -archivePath build/MyApp.xcarchive

xcodebuild -exportArchive \\
  -archivePath build/MyApp.xcarchive \\
  -exportOptionsPlist ExportOptions.plist \\
  -exportPath build/export \\
  -allowProvisioningUpdates \\
  -authenticationKeyPath "$HOME/.appstoreconnect/private_keys/AuthKey_$ASC_KEY_ID.p8" \\
  -authenticationKeyID "$ASC_KEY_ID" \\
  -authenticationKeyIssuerID "$ASC_ISSUER_ID"`;

export function IosCliPost() {
  return (
    <>
      <p>
        Our iOS releases do not go through the Xcode Organizer. We build the{" "}
        <code>.ipa</code> with Flutter and send it to App Store Connect with{" "}
        <code>altool</code>, which already ships with Xcode. No Fastlane, no
        extra service. This is the flow, plus a script that runs it in one go.
      </p>

      <h2>Before the first upload</h2>
      <p>These are one-time steps, and they do need a screen:</p>
      <ul>
        <li>An active Apple Developer account, and a Mac with Xcode installed.</li>
        <li>
          An app record in App Store Connect with a matching{" "}
          <strong>bundle ID</strong>. The upload fails without it.
        </li>
        <li>
          Signing configured once in Xcode: open{" "}
          <code>ios/Runner.xcworkspace</code>, go to{" "}
          <strong>Signing &amp; Capabilities</strong>, pick your team and turn
          on automatic signing.
        </li>
      </ul>
      <p>
        If you are starting from zero, read{" "}
        <Link href="/blog/create-apple-developer-account">
          setting up the developer account
        </Link>{" "}
        and{" "}
        <Link href="/blog/publish-ios-app">publishing step by step</Link> first.
      </p>

      <h2>1 — Create an API key</h2>
      <p>
        <code>altool</code> accepts an Apple ID with an app-specific password,
        but an API key is the better choice. It is not tied to one
        person&apos;s login, and you can revoke it on its own.
      </p>
      <ol>
        <li>
          In{" "}
          <a href="https://appstoreconnect.apple.com" target="_blank" rel="noopener noreferrer">
            App Store Connect
          </a>
          , open <strong>Users and Access → Integrations</strong> and generate
          a team key with the <strong>App Manager</strong> role.
        </li>
        <li>
          Note the <strong>Key ID</strong> and the <strong>Issuer ID</strong>.
        </li>
        <li>
          Download the <code>.p8</code> file. Apple lets you download it{" "}
          <strong>only once</strong>, so back it up somewhere safe.
        </li>
      </ol>
      <p>
        Put the file where <code>altool</code> looks for it, so you never have
        to pass a path:
      </p>
      <pre>
        <code>{API_KEY_SETUP}</code>
      </pre>
      <p>
        Treat the <code>.p8</code> like a password. Keep it out of the repo.
      </p>

      <h2>2 — Bump the version</h2>
      <p>
        In <code>pubspec.yaml</code> the format is{" "}
        <code>version: 1.0.1+2</code>. The part before the plus is what users
        see. The part after it is the build number, and it has to go up with
        every upload, even when the last build was never released.
      </p>

      <h2>3 — Build the IPA</h2>
      <pre>
        <code>{BUILD}</code>
      </pre>
      <p>
        The signed file lands in <code>build/ios/ipa/</code>. Release mode is
        also where our apps switch to the production API, so this is a good
        moment to confirm you are not shipping a debug URL.
      </p>

      <h2>4 — Validate, then upload</h2>
      <p>
        Validation catches problems such as bad signing or a missing icon
        before you spend time on the upload.
      </p>
      <pre>
        <code>{VALIDATE}</code>
      </pre>
      <pre>
        <code>{UPLOAD}</code>
      </pre>
      <p>
        A successful upload is not the end. Apple still has to process the
        build. Take the delivery ID from the upload output and wait for it:
      </p>
      <pre>
        <code>{STATUS}</code>
      </pre>
      <p>
        Once processing finishes, the build shows up in{" "}
        <strong>TestFlight</strong> and can be attached to a version.
      </p>

      <h2>The whole thing in one script</h2>
      <p>
        Save this as <code>scripts/ship-ios.sh</code>. It stops at the first
        error and tags the commit only after the upload succeeds.
      </p>
      <pre>
        <code>{SCRIPT}</code>
      </pre>

      <h2>Not using Flutter?</h2>
      <p>
        For a native project, <code>xcodebuild</code> can archive and upload
        by itself. The trick is <code>destination</code> set to{" "}
        <code>upload</code> in <code>ExportOptions.plist</code>:
      </p>
      <pre>
        <code>{EXPORT_OPTIONS}</code>
      </pre>
      <pre>
        <code>{NATIVE}</code>
      </pre>

      <h2>When it fails</h2>
      <ul>
        <li>
          <strong>The build number was already used.</strong> Raise the number
          after the plus and build again.
        </li>
        <li>
          <strong>No suitable application record.</strong> The app does not
          exist in App Store Connect yet, or the bundle ID does not match.
        </li>
        <li>
          <strong>Authentication fails.</strong> Check that the file is still
          named <code>AuthKey_&lt;key id&gt;.p8</code> and that you did not
          swap the Key ID and the Issuer ID.
        </li>
        <li>
          <strong>The build says “Missing Compliance”.</strong> If your app
          uses only exempt encryption, such as plain HTTPS, set{" "}
          <code>ITSAppUsesNonExemptEncryption</code> to <code>false</code> in{" "}
          <code>Info.plist</code> and the question stops coming back.
        </li>
      </ul>

      <h2>What still happens in the browser</h2>
      <p>
        The command line gets the build to Apple. Choosing the build for a
        version, writing the release notes and pressing{" "}
        <strong>Submit for Review</strong> still happen in App Store Connect.
        We keep that part manual on purpose: a last look before real users get
        it is worth the two minutes.
      </p>
    </>
  );
}
