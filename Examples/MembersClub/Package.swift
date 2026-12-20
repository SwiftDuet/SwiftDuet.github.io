// swift-tools-version: 6.4

import PackageDescription

let package = Package(
    name: "MembersClub",
    platforms: [.macOS(.v14)],
    dependencies: [
        .package(url: "https://github.com/SwiftDuet/SwiftDuet.git", from: "1.1.0"),
    ],
    targets: [
        .executableTarget(
            name: "MembersClub",
            dependencies: [
                .product(name: "SwiftDuet", package: "SwiftDuet"),
                .product(name: "LoopbackRedirect", package: "SwiftDuet"),
            ],
            resources: [.copy("Frontend")]
        ),
    ]
)
