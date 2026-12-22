// swift-tools-version: 6.4

import PackageDescription

let package = Package(
    name: "Cinema",
    platforms: [.macOS(.v14)],
    dependencies: [
        .package(url: "https://github.com/SwiftDuet/SwiftDuet.git", from: "1.5.0"),
    ],
    targets: [
        .executableTarget(
            name: "Cinema",
            dependencies: [
                .product(name: "SwiftDuet", package: "SwiftDuet"),
            ]
        ),
    ]
)
