import Foundation
import SwiftDuet

// MARK: The page

struct FlagsPage: Page {
    let flags = [
        "/belgium.svg": ["black", "gold", "crimson"],
        "/france.svg": ["darkblue", "white", "crimson"],
        "/ireland.svg": ["seagreen", "white", "darkorange"],
        "/italy.svg": ["seagreen", "white", "crimson"],
    ]

    func response(to request: PageRequest) async throws -> PageResponse {
        if request.path == "/" {
            return PageResponse(Data(index.utf8), fileExtension: "html")
        }
        if let colours = flags[request.path] {
            return PageResponse(Data(drawing(of: colours).utf8), fileExtension: "svg")
        }
        return .notFound
    }
}

// MARK: What it answers

private extension FlagsPage {
    // An image for each flag, such as <img src="./france.svg">
    var index: String {
        let images = flags.keys.sorted().map { "<img src=\".\($0)\" alt=\"\">" }
        return """
        <!doctype html>
        <title>Flags</title>
        <style>
          body { display: grid; grid-template-columns: 1fr 1fr; gap: 16px }
          body { margin: 16px; background: lightgrey }
        </style>
        \(images.joined(separator: "\n"))
        """
    }

    // Three stripes, each with its colour
    func drawing(of colours: [String]) -> String {
        let stripes = colours.enumerated().map { index, colour in
            "<rect x=\"\(index)\" width=\"1\" height=\"2\" fill=\"\(colour)\"/>"
        }
        return """
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2">
        \(stripes.joined(separator: "\n"))
        </svg>
        """
    }
}
