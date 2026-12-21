// swift-tools-version: 6.4

import PackageDescription

let package = Package(
    name: "PaintTubes",
    platforms: [.macOS(.v14)],
    // MARK: The dependency
    dependencies: [
        .package(
            url: "https://github.com/SwiftDuet/SwiftDuet.git",
            from: "1.4.0",
            traits: ["ApplePrivateAPIs"]
        ),
    ],
    // MARK: The targets
    targets: [
        .executableTarget(
            name: "PaintTubes",
            dependencies: [
                .product(name: "SwiftDuet", package: "SwiftDuet"),
            ],
            resources: [.copy("Frontend")]
        ),
    ]
)
