import Foundation
import SwiftDuet

// MARK: The logger

private let logger = SDLogger(subsystem: "org.example.RainGauge", category: "Gauge")

// MARK: The gauge

@Exposed("Frontend/RainGaugeWindow.js")
final class RainGaugeWindow: Window {
    @Tell var millimetres = 0

    @Invocable func rain() {
        guard millimetres < 50 else {
            logger.error("It rained, but the gauge is full")
            return
        }
        millimetres += 10
        logger.info("The gauge has \(millimetres) mm")
        if millimetres == 50 {
            logger.warning("The gauge is full: empty it")
        }
    }

    @Invocable func empty() {
        logger.notice("Someone emptied the gauge")
        millimetres = 0
    }

    // MARK: The page

    override var page: any Page {
        LocalPage(index: Bundle.module.url(forResource: "index", withExtension: "html", subdirectory: "Frontend")!)
    }

    init() {
        super.init(title: "Rain gauge", size: Size(width: 320, height: 240))
    }
}
