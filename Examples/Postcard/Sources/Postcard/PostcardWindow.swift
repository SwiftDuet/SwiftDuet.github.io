import Foundation
import SwiftDuet

// MARK: The window

final class PostcardWindow: Window {
    override var page: any Page {
        LocalPage(index: indexURL)
    }

    init() {
        super.init(title: "Postcard", size: Size(width: 480, height: 320))
    }
}

// MARK: The index file

private let indexURL = Bundle.module.url(
    forResource: "index",
    withExtension: "html",
    subdirectory: "Frontend"
)!
