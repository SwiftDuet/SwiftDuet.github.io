import Foundation
import SwiftDuet

@Exposed("Frontend/RecipeWindow.js")
final class RecipeWindow: Window {
    @Tell var recipe = Recipe(
        title: "Pancakes",
        steps: ["Whisk the eggs, the milk and the flour.", "Wait half an hour.", "Fry them, one by one."]
    )

    // MARK: Printing

    @Invocable func printCard() {
        Task {
            let outcome = await present(.print(.page(LiteralPage(html: recipe.card))))
            if outcome == .failed {
                await present(.acknowledgement(
                    title: "The recipe wasn't printed",
                    message: "Check the printer, and try again."
                ))
            }
        }
    }

    // MARK: The page

    override var page: any Page {
        LocalPage(index: Bundle.module.url(forResource: "index", withExtension: "html", subdirectory: "Frontend")!)
    }

    init() {
        super.init(title: "Recipe", size: Size(width: 420, height: 300))
    }
}
