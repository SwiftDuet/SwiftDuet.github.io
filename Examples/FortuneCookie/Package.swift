// swift-tools-version: 6.4

import PackageDescription

let package = Package(
    name: "FortuneCookie",
    platforms: [.macOS(.v14)],
    dependencies: [
        .package(url: "https://github.com/SwiftDuet/SwiftDuet.git", from: "1.4.0"),
    ],
    // MARK: The targets
    targets: [
        // C target that embeds the packed cassette into the executable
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
