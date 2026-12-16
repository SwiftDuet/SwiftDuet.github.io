# SwiftDuet — Learning Plan

A plan for learning SwiftDuet in 37 lessons, from the most essential to the most specific, both from one group to the next and within each group.

## Primary: what you need to make an application

| # | Lesson | Summary |
|---|---|---|
| 1 | The two halves | The Swift backend owns the windows and the state; the web frontend presents the state and makes requests. |
| 2 | Your first application | Add the package, write a `DesktopDelegate`, attach a window in `didFinishLaunching()` and call `Desktop.shared.run()`. |
| 3 | A window and its page | Subclass `Window`, and return a `LocalPage` with the frontend's files from `page`. |
| 4 | Publishing state with `@Tell` | Expose Swift properties to the page, which reads them in `be.state` and follows them with `be.listen`. |
| 5 | Taking requests with `@Invocable` | Let the page call Swift methods, the only way for it to change the state. |
| 6 | A typed frontend | Mark the window with `@Exposed("path")`, and generate its TypeScript or JavaScript with `sd-cli generate`. |
| 7 | The types that cross the bridge | How structures, enums, dates and optionals become JSON and TypeScript, and what isn't supported. |
| 8 | Business errors and programming errors | What reaches the page as a `BeError`, and what stops the application in debug builds but is only logged in release builds. |
| 9 | What the page can do | The security policy that blocks inline scripts, and the external links that open in the browser. |
| 10 | Configuring a window | The title, the size and its limits, the initial position, and the modifiers of `WindowConfiguration`. |
| 11 | The lifecycle of a window | From `didAttach()` and `didLoad()` to `shouldClose()` and `didClose()`, and what to do at each point. |
| 12 | Cassettes | Pack the frontend into a single file with `sd-cli cassette`, embed it in the executable and show it with `CassettePage`. |
| 13 | Asking the page with `@Ask` | Ask the page a question and wait for the answer, with a time limit and `AskError`. |

## Secondary: what you will probably need sooner or later

| # | Lesson | Summary |
|---|---|---|
| 14 | Several windows | Share a model between windows, place them side by side, and make tool windows. |
| 15 | A frontend with a development server | Use `ExternalPage` with Vite or a similar tool during development, and `CassettePage` or `LocalPage` in the final build. |
| 16 | Generating code automatically | Regenerate the code with `--watch`, the build-tool plugin or the command plugin. |
| 17 | Application events | Handle the launch, the reopening and the termination of the application in its `DesktopDelegate`. |
| 18 | Menus and shortcuts | Build a `MenuBar` from your own items and the standard ones, with shortcuts, and update it. |
| 19 | Modal dialogs | Show messages, confirmations and text fields with `ModalDialog`. |
| 20 | File dialogs | Open and save files and directories with `FileDialog`, filtered by type. |
| 21 | User settings | Configure `UserSettings`, and keep preferences in each system's own place. |
| 22 | The clipboard | Read and write text, PNG images and files with `Clipboard`. |
| 23 | Differences between platforms | Adjust each system with `.appKit`, `.win32` and `.gtk`, and know the limits of each. |
| 24 | Logging | Write to the log with `SDLogger`, by level and category. |
| 25 | Distributing the application | Describe profiles in `Distribute.yaml`, and make the final `.app` or folder with `sd-cli bundle`. |

## Tertiary: the most specific

| # | Lesson | Summary |
|---|---|---|
| 26 | Signing, archives and identity | Sign and notarise on macOS, make a zip or a tar, and bring the version into the code with `AppIdentity`. |
| 27 | Secrets | Keep tokens and other sensitive data in the system's secure store with `Secrets`. |
| 28 | An icon in the system tray | Make a `StatusItem` with an icon and a menu or a window of its own. |
| 29 | Opening URLs and files | Register URL schemes, respond to `open(urls:)`, and keep the application to a single instance. |
| 30 | External sites and logins | Show a site with `WebSitePage`, or log in through the browser with `LoopbackRedirect`. |
| 31 | Pages made in code | Serve HTML with `LiteralPage`, or implement the `Page` protocol to answer each request. |
| 32 | Windows with a look of their own | Remove the frame, drag with `data-be-drag`, and use transparency and shapes (shapes only on macOS). |
| 33 | Printing | Print a page or a PDF with `PrintDialog`, with or without showing the dialog. |
| 34 | Native views above the page | Place AppKit, Win32 or GTK controls over the page with `addOverlay(_:)`. |
| 35 | Translating the standard texts | Replace the English texts of the menus and dialogs with `StandardTexts`. |
| 36 | Web processes and memory | Share one process between light windows with `WebProcessGroup`, where the platform allows it. |
| 37 | Inside SwiftDuet | The message protocol, the `be://` server, and how the code is organised by platform. |
