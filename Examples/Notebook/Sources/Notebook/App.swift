import Foundation
import SDBundlerMailbox
import SwiftDuet

// MARK: The delegate

@MainActor
final class AppDelegate: DesktopDelegate {
    let window = NotebookWindow()

    var isSingleInstance: Bool {
        true
    }

    func didFinishLaunching() {
        Desktop.shared.attach(window)
    }

    func open(urls: [URL]) {
        guard let file = urls.first(where: \.isFileURL) else { return }
        window.open(file: file)
        if window.isAttached {
            window.activate()
        }
    }
}

// MARK: The entry point

@main
struct Notebook {
    @MainActor
    static func main() {
        Desktop.shared.applicationID = AppIdentity.appID
        Desktop.shared.documentTypes = AppIdentity.documentTypes.map(DocumentType.init)
        Desktop.shared.delegate = AppDelegate()
        Desktop.shared.run()
    }
}
