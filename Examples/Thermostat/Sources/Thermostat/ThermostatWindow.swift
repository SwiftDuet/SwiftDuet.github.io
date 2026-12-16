import Foundation
import SwiftDuet

// MARK: The thermostat

/// The window that sets the temperature of a room.
@Exposed("Frontend/ThermostatWindow.js")
final class ThermostatWindow: Window {
    /// The temperature to keep, in degrees Celsius.
    @Tell var target = 20

    /// Changes the temperature, between 5 and 30 degrees.
    @Invocable func setTarget(_ degrees: Int) {
        target = min(max(degrees, 5), 30)
    }

    // MARK: The page

    override var page: any Page {
        LocalPage(index: Bundle.module.url(forResource: "index", withExtension: "html", subdirectory: "Frontend")!)
    }

    init() {
        super.init(title: "Thermostat", size: Size(width: 320, height: 200))
    }
}
