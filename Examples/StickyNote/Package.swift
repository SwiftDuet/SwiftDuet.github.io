// swift-tools-version: 6.4

import PackageDescription

let package = Package(
    name: "StickyNote",
    platforms: [.macOS(.v14)],
    dependencies: [
        .package(url: "https://github.com/SwiftDuet/SwiftDuet.git", from: "1.0.1"),
    ],
    targets: [
        .executableTarget(
            name: "StickyNote",
            dependencies: [
                .product(name: "SwiftDuet", package: "SwiftDuet"),
            ],
            resources: [.copy("Frontend")]
        ),
    ]
)
