import Foundation
import SwiftDuet

@Exposed("Frontend/GoldfishWindow.js")
final class GoldfishWindow: Window {
    @Tell var name = "Bubbles"
    @Tell var meals = 0

    // MARK: A message

    @Invocable func feed() {
        meals += 1
        guard meals == 3 else { return }
        Task {
            await present(.acknowledgement(
                title: "\(name) is full",
                message: "Come back tomorrow."
            ))
        }
    }

    // MARK: A choice

    override func shouldClose() async -> Bool {
        var canClose = false
        await present(.binaryOption(
            title: "Leave \(name) alone?",
            message: "Goldfish don't like to be alone.",
            secondaryTitle: "Stay",
            primaryTitle: "Leave",
            primaryAction: { _ in canClose = true }
        ))
        return canClose
    }

    // MARK: A text

    @Invocable func rename() {
        Task {
            await present(ModalDialog(
                message: ModalDialogMessage("A new name", "What will you call it now?"),
                inputs: [ModalDialogField("Name", initialValue: name)],
                actions: [
                    ModalDialogAction("Cancel").cancel(),
                    ModalDialogAction("Rename") { values in self.name = values[0] },
                ]
            ))
        }
    }

    // MARK: The page

    override var page: any Page {
        LocalPage(index: Bundle.module.url(forResource: "index", withExtension: "html", subdirectory: "Frontend")!)
    }

    init() {
        super.init(title: "Goldfish", size: Size(width: 360, height: 280))
    }
}
