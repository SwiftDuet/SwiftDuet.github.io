// swift-tools-version: 6.4

import PackageDescription

let package = Package(
    name: "FortuneCookie",
    platforms: [.macOS(.v14)],
    dependencies: [
        .package(url: "https://github.com/SwiftDuet/SwiftDuet.git", from: "1.0.0"),
    ],
    // MARK: The targets
    targets: [
        // The cassette, and the C file that puts it in the executable
        .target(
            name: "FrontendCassette",
            dependencies: [
                .product(name: "Cassette", package: "SwiftDuet"),
            ]
        ),
        .executableTarget(
            name: "FortuneCookie",
            dependencies: [
                .product(name: "SwiftDuet", package: "SwiftDuet"),
                .product(name: "Cassette", package: "SwiftDuet"),
                "FrontendCassette",
            ]
        ),
    ]
    // MARK: The end
)
