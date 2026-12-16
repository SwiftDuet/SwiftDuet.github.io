import Foundation
import SDBundlerMailbox
import SwiftDuet

// MARK: The delegate

@MainActor
final class AppDelegate: DesktopDelegate {
    let window = PostboxWindow()

    func didFinishLaunching() {
        Desktop.shared.attach(window)
    }

    func open(urls: [URL]) {
        for url in urls {
            window.receive(url)
        }
        if window.isAttached {
            window.activate()
        }
    }

    // MARK: A single instance

    var isSingleInstance: Bool {
        true
    }
}

// MARK: The entry point

@main
struct Postbox {
    @MainActor
    static func main() {
        Desktop.shared.applicationID = AppIdentity.appID
        Desktop.shared.urlSchemes = AppIdentity.urlSchemes
        Desktop.shared.delegate = AppDelegate()
        Desktop.shared.run()
    }
}
