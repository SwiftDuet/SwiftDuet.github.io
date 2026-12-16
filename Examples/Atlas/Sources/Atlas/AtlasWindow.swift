import Foundation
import MapKit
import SwiftDuet

// This example is for macOS: MapKit exists only on Apple's systems

@Exposed("Frontend/AtlasWindow.js")
final class AtlasWindow: Window {
    // MARK: The map

    private let map = MKMapView()

    override func didAttach() {
        addOverlay(map)
    }

    @Invocable func placeMap(x: Double, y: Double, width: Double, height: Double) {
        map.frame = NSRect(x: x, y: y, width: width, height: height)
    }

    // MARK: Travelling

    @Invocable func visit(latitude: Double, longitude: Double) {
        map.region = MKCoordinateRegion(
            center: CLLocationCoordinate2D(latitude: latitude, longitude: longitude),
            span: MKCoordinateSpan(latitudeDelta: 0.2, longitudeDelta: 0.2)
        )
    }

    // MARK: The page

    override var page: any Page {
        LocalPage(index: Bundle.module.url(forResource: "index", withExtension: "html", subdirectory: "Frontend")!)
    }

    init() {
        super.init(title: "Atlas", size: Size(width: 640, height: 480))
    }
}
