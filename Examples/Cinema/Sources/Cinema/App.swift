import Foundation
import SwiftDuet

/// The application: it opens the player window for the video passed on the command line.
@MainActor
final class AppDelegate: DesktopDelegate {
    private var window: VideoPlayerWindow?

    func didFinishLaunching() {
        let path = CommandLine.arguments.dropFirst().first ?? "clip.mp4"
        let window = VideoPlayerWindow(video: URL(filePath: path))
        self.window = window
        Desktop.shared.attach(window)
    }
}

@main
struct Cinema {
    @MainActor
    static func main() {
        Desktop.shared.delegate = AppDelegate()
        Desktop.shared.run()
    }
}
