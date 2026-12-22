// swift-tools-version: 6.4

import PackageDescription

let package = Package(
    name: "NightSky",
    platforms: [.macOS(.v14)],
    traits: [
        .trait(
            name: "HotReloadable",
            description: "Shows the page from Vite's development server."
        ),
    ],
    dependencies: [
        .package(url: "https://github.com/SwiftDuet/SwiftDuet.git", from: "1.5.0"),
    ],
    targets: [
        .executableTarget(
            name: "NightSky",
            dependencies: [
                .product(name: "SwiftDuet", package: "SwiftDuet"),
            ],
            resources: [.copy("Frontend")]
        ),
    ]
)
