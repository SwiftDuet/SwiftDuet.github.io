import Foundation
import SwiftDuet

// MARK: The item

final class CoffeeStatus: StatusItem {
    private var isOnBreak = false

    override var icon: StatusItemIcon {
        .png(isOnBreak ? fullCup : emptyCup)
            .appleSFSymbol(isOnBreak ? "cup.and.saucer.fill" : "cup.and.saucer")
    }

    override var toolTip: String? {
        isOnBreak ? "On a break" : "Working"
    }

    override var menu: Menu? {
        Menu {
            MenuItem(isOnBreak ? "Back to &Work" : "&Coffee Break") {
                self.toggleBreak()
            }
            MenuItem.separator
            MenuItem.quit
        }
    }

    private func toggleBreak() {
        isOnBreak.toggle()
        panel.isOnBreak = isOnBreak
        update()
    }

    // MARK: The window

    private let panel = CoffeeWindow()

    override var window: Window? {
        panel
    }
}

// MARK: The images

private let emptyCup = Bundle.module.url(forResource: "EmptyCup", withExtension: "png", subdirectory: "Icons")!
private let fullCup = Bundle.module.url(forResource: "FullCup", withExtension: "png", subdirectory: "Icons")!
