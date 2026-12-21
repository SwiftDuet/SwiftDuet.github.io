// swift-tools-version: 6.4

import PackageDescription

let package = Package(
    name: "SodaMachine",
    platforms: [.macOS(.v14)],
    dependencies: [
        .package(url: "https://github.com/SwiftDuet/SwiftDuet.git", from: "1.3.0"),
    ],
    targets: [
        // C target that embeds the packed cassette into the executable
        .target(
            name: "FrontendCassette",
            dependencies: [
                .product(name: "Cassette", package: "SwiftDuet"),
            ]
        ),
        .executableTarget(
            name: "SodaMachine",
            dependencies: [
                .product(name: "SwiftDuet", package: "SwiftDuet"),
                .product(name: "Cassette", package: "SwiftDuet"),
                "FrontendCassette",
            ]
        ),
    ]
)
