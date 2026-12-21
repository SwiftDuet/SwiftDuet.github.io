// swift-tools-version: 6.4

import PackageDescription

let package = Package(
    name: "CoffeeBreak",
    platforms: [.macOS(.v14)],
    dependencies: [
        .package(url: "https://github.com/SwiftDuet/SwiftDuet.git", from: "1.4.0"),
    ],
    targets: [
        .executableTarget(
            name: "CoffeeBreak",
            dependencies: [
                .product(name: "SwiftDuet", package: "SwiftDuet"),
            ],
            resources: [.copy("Frontend"), .copy("Icons")]
        ),
    ]
)
