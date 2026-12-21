// swift-tools-version: 6.4

import PackageDescription

let package = Package(
    name: "Dice",
    platforms: [.macOS(.v14)],
    dependencies: [
        .package(url: "https://github.com/SwiftDuet/SwiftDuet.git", from: "1.3.2"),
    ],
    // MARK: The target
    targets: [
        .executableTarget(
            name: "Dice",
            dependencies: [
                .product(name: "SwiftDuet", package: "SwiftDuet"),
            ],
            resources: [.process("Frontend")],
            plugins: [
                .plugin(name: "SwiftDuetGenPlugin", package: "SwiftDuet"),
            ]
        ),
    ]
    // MARK: The end
)
