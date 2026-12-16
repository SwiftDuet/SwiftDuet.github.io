import Foundation
import SwiftDuet

@Exposed("Frontend/PastelariaWindow.js")
final class PastelariaWindow: Window {
    @Tell var cakes = 0

    // MARK: Asking

    @Invocable func offer() {
        Task {
            await present(.binaryOption(
                title: "Um pastel de nata?",
                message: "Acabaram de sair do forno.",
                primaryTitle: "Quero",
                primaryAction: { _ in self.cakes += 1 }
            ))
        }
    }

    // MARK: The menus

    override var menuBar: MenuBar? {
        .standard
    }

    // MARK: The page

    override var page: any Page {
        LocalPage(index: Bundle.module.url(forResource: "index", withExtension: "html", subdirectory: "Frontend")!)
    }

    init() {
        super.init(title: "Pastelaria", size: Size(width: 360, height: 220))
    }
}
