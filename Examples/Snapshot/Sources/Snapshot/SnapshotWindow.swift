import Foundation
import SwiftDuet

@Exposed("Frontend/SnapshotWindow.js")
final class SnapshotWindow: Window {
    // MARK: Sharing

    @Invocable func share() {
        Task {
            await present(.share(.file(pictureURL)))
        }
    }

    // MARK: Availability

    @Tell var canShare: Bool = ShareSheet.isAvailable

    // MARK: The page

    override var page: any Page {
        LocalPage(index: Bundle.module.url(forResource: "index", withExtension: "html", subdirectory: "Frontend")!)
    }

    init() {
        super.init(title: "Snapshot", size: Size(width: 420, height: 380))
    }
}

// MARK: The picture

private let pictureURL = Bundle.module.url(
    forResource: "balloon",
    withExtension: "png",
    subdirectory: "Frontend"
)!
