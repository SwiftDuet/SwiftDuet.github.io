// swift-tools-version: 6.4

import PackageDescription

let package = Package(
    name: "AuctionHouse",
    platforms: [.macOS(.v14)],
    dependencies: [
        .package(url: "https://github.com/SwiftDuet/SwiftDuet.git", from: "1.6.0"),
    ],
    targets: [
        // MARK: Targets
        .executableTarget(
            name: "AuctionHouse",
            dependencies: [
                .product(name: "SwiftDuet", package: "SwiftDuet"),
            ]
        ),
        .testTarget(
            name: "AuctionHouseTests",
            dependencies: [
                "AuctionHouse",
                .product(name: "SwiftDuetTesting", package: "SwiftDuet"),
            ],
            plugins: [
                .plugin(name: "SwiftDuetTestPagePlugin", package: "SwiftDuet"),
            ]
        ),
    ]
)
