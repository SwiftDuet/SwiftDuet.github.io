// swift-tools-version: 6.4

import PackageDescription

let package = Package(
    name: "Postbox",
    platforms: [.macOS(.v14)],
    dependencies: [
        .package(url: "https://github.com/SwiftDuet/SwiftDuet.git", from: "1.2.0"),
    ],
    targets: [
        // sd-cli bundle writes AppIdentity.swift here
        .target(name: "SDBundlerMailbox"),
        .executableTarget(
            name: "Postbox",
            dependencies: [
                "SDBundlerMailbox",
                .product(name: "SwiftDuet", package: "SwiftDuet"),
            ],
            resources: [.copy("Frontend")]
        ),
    ]
)
