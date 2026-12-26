# SwiftDuet — Learning Plan

A progressive 42-lesson curriculum for SwiftDuet, arranged from core fundamentals to specialized platform features.

## Primary: core concepts for building an application

| # | Lesson | Summary |
|---|---|---|
| 1 | The two halves | How SwiftDuet splits an app between a Swift backend that owns windows and state, and a web frontend that renders the UI and sends requests. |
| 2 | Your first application | Set up a Swift package, implement a `DesktopDelegate`, attach a window in `didFinishLaunching()`, and start the app with `Desktop.shared.run()`. |
| 3 | A window and its page | Subclass `Window` and serve HTML, CSS, and assets from a directory using `LocalPage`. |
| 4 | Publishing state with `@Tell` | Push Swift properties to the page automatically, read them via `be.state`, and subscribe to updates with `be.listen`. |
| 5 | Taking requests with `@Invocable` | Expose Swift methods to the page so user interactions can safely drive state changes. |
| 6 | A typed frontend | Annotate windows with `@Exposed("path")` and generate typed TypeScript or JavaScript bindings with `sd-cli generate`. |
| 7 | The types that cross the bridge | How structs, enums, dates, and optionals serialize across the Swift–JavaScript boundary, and which types are not supported. |
| 8 | Business errors and programming errors | Distinguishing expected domain failures (`BeError`) from developer mistakes that halt debug builds and log `ProtocolError` in release builds. |
| 9 | What the page can do | How SwiftDuet's default Content Security Policy blocks inline scripts and routes external links to the system browser. |
| 10 | Configuring a window | Set titles, dimensions, resize limits, initial screen positions, and behavior modifiers with `WindowConfiguration`. |
| 11 | The lifecycle of a window | Handle `didAttach()`, `didLoad()`, `shouldClose()`, and `didClose()` to manage resources and intercept window closing. |
| 12 | Cassettes | Bundle frontend assets into a single compressed archive with `sd-cli cassette`, embed it in the executable, and serve it via `CassettePage`. |
| 13 | Asking the page with `@Ask` | Request transient state, user decisions, or browser-side actions from the frontend using async `@Ask` methods, custom timeouts, and `AskError` handling. |

## Secondary: features most applications eventually need

| # | Lesson | Summary |
|---|---|---|
| 14 | Several windows | Coordinate multiple windows around a shared Swift model, position windows relative to one another, and create floating tool windows. |
| 15 | A frontend with a development server | Load pages from Vite's dev server via `ExternalPage` during development, and switch to `LocalPage` or `CassettePage` for production builds. |
| 16 | Generating code automatically | Keep frontend bindings synchronized using `sd-cli generate --watch`, the SwiftPM build-tool plugin, or the command plugin. |
| 17 | Application events | Respond to launch, Dock reopen, quit, and appearance events in `DesktopDelegate`. |
| 18 | Menus and shortcuts | Build a native `MenuBar` with custom items, standard system menus, and keyboard shortcuts, and refresh it when state changes. |
| 19 | Modal dialogs | Present native alerts, confirmations, and text-input prompts with `ModalDialog`. |
| 20 | File dialogs | Let users pick files or folders to open and save with `FileDialog` and `FileType` filters. |
| 21 | Dropping files and images | Enable `.acceptsFileDrops(true)`, mark HTML drop zones with `data-be-drop`, and handle external files and browser images in `didDropFiles(_:on:)` and `didDropImage(_:type:on:)`. |
| 22 | User settings | Configure `UserSettings` to persist lightweight preferences in each operating system's native storage. |
| 23 | The clipboard | Read and write text, PNG images, and file URLs through `Clipboard.shared`. |
| 24 | Differences between platforms | Customize per-OS window behavior with `.appKit`, `.win32`, and `.gtk`, and understand platform-specific limitations. |
| 25 | Logging | Record structured diagnostics by level and category with `SDLogger`, and route logs through `swift-log` on Windows and Linux. |
| 26 | Testing windows | Test `@Tell` state, `@Invocable` methods, and `@Ask` questions headlessly with `swift test` using `SwiftDuetTesting`'s `TestPage` and `SwiftDuetTestPagePlugin`. |
| 27 | Distributing the application | Define platform profiles in `Distribute.yaml` and package ready-to-run apps with `sd-cli bundle`. |

## Tertiary: specialized capabilities

| # | Lesson | Summary |
|---|---|---|
| 28 | Signing, archives and identity | Configure macOS distribution channels (`DeveloperID` and `AppStore`) and Windows Authenticode signing, produce zip or tar archives, and read build metadata in Swift via `AppIdentity`. |
| 29 | Secrets | Store tokens, passwords, and other sensitive values in each platform's encrypted credential store with `Secrets`. |
| 30 | An icon in the system tray | Build a menu bar or tray utility with `StatusItem`, custom icons, context menus, and attached popover windows. |
| 31 | Opening URLs and files | Handle incoming files and custom URLs in `open(urls:)`, register URL schemes, and enforce single-instance behavior. |
| 32 | Associating file types | Declare document types and custom document icons in `Distribute.yaml`, register them on Windows with `Desktop.shared.documentTypes`, and install MIME definitions on Linux. |
| 33 | External sites and logins | Display third-party web pages safely with `WebSitePage`, or authenticate users in the system browser using `LoopbackRedirect`. |
| 34 | Pages made in code | Serve inline HTML with `LiteralPage` or implement the `Page` protocol to generate responses dynamically on demand. |
| 35 | Overriding requests in a page | Intercept specific paths in `LocalPage`, `LiteralPage`, and `CassettePage` with `overrides` to stream large media such as video or replace bundled assets without writing a custom `Page`. |
| 36 | Windows with a look of their own | Build frameless windows with `data-be-drag` regions, custom closing controls, transparency, and non-rectangular shapes on macOS. |
| 37 | Printing | Generate print-ready HTML or print PDFs through `PrintDialog`, interactively or silently. |
| 38 | Sharing | Let users send files, links, and text to other applications through the system's share sheet with `ShareSheet`. |
| 39 | Native overlays | Embed platform-native AppKit, Win32, or GTK views directly above a web page with `addOverlay(_:)`. |
| 40 | Translating menus and dialogs | Localize SwiftDuet's built-in menu titles and dialog button labels using `StandardTexts`. |
| 41 | Web processes and memory | Share a single web engine process across lightweight windows with `WebProcessGroup` where the platform supports it. |
| 42 | Inside SwiftDuet | A look under the hood at the JSON bridge protocol, the internal `be://` scheme handler, and the codebase architecture. |
