// swift-tools-version: 6.4

import PackageDescription

let package = Package(
    name: "RainGauge",
    platforms: [.macOS(.v14)],
    // MARK: The dependencies
    dependencies: [
        .package(
            url: "https://github.com/SwiftDuet/SwiftDuet.git",
            from: "1.4.0",
            traits: ["WithAppleSwiftLog"]
        ),
        .package(url: "https://github.com/apple/swift-log.git", from: "1.17.2"),
    ],
    // MARK: The targets
    targets: [
        .executableTarget(
            name: "RainGauge",
            dependencies: [
                .product(name: "SwiftDuet", package: "SwiftDuet"),
                .product(
                    name: "Logging",
                    package: "swift-log",
                    condition: .when(platforms: [.linux, .windows])
                ),
            ],
            resources: [.copy("Frontend")]
        ),
    ]
)
