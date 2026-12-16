import Foundation
import SwiftDuet

// MARK: The jukebox

@Exposed("Frontend/JukeboxWindow.js")
final class JukeboxWindow: Window {
    @Tell var song = "Blue Moon"
    @Tell var isPlaying = false

    private let songs = ["Blue Moon", "Summertime", "Stardust"]

    // MARK: The menus

    override var menuBar: MenuBar? {
        MenuBar {
            Menu.application
            Menu("&File") {
                MenuItem.close
            }
            Menu.edit
            Menu("&Music") {
                MenuItem(isPlaying ? "&Stop" : "&Play", shortcut: "p") {
                    self.togglePlaying()
                }
                MenuItem.separator
                for name in songs {
                    MenuItem(name) { self.choose(name) }
                        .checked(name == song)
                }
            }
            Menu.window
        }
    }

    // MARK: The changes

    @Invocable func togglePlaying() {
        isPlaying.toggle()
        updateMenuBar()
    }

    func choose(_ name: String) {
        song = name
        updateMenuBar()
    }

    // MARK: The page

    override var page: any Page {
        LocalPage(index: Bundle.module.url(forResource: "index", withExtension: "html", subdirectory: "Frontend")!)
    }

    init() {
        super.init(title: "Jukebox", size: Size(width: 360, height: 220))
    }
}
