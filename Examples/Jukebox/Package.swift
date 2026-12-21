// swift-tools-version: 6.4

import PackageDescription

let package = Package(
    name: "Jukebox",
    platforms: [.macOS(.v14)],
    dependencies: [
        .package(url: "https://github.com/SwiftDuet/SwiftDuet.git", from: "1.3.2"),
    ],
    targets: [
        .executableTarget(
            name: "Jukebox",
            dependencies: [
                .product(name: "SwiftDuet", package: "SwiftDuet"),
            ],
            resources: [.copy("Frontend")]
        ),
    ]
)
