// swift-tools-version: 6.4

import PackageDescription

let package = Package(
    name: "Notebook",
    platforms: [.macOS(.v14)],
    dependencies: [
        .package(url: "https://github.com/SwiftDuet/SwiftDuet.git", from: "1.6.0"),
    ],
    targets: [
        // sd-cli bundle writes AppIdentity.swift here
        .target(name: "SDBundlerMailbox"),
        .executableTarget(
            name: "Notebook",
            dependencies: [
                "SDBundlerMailbox",
                .product(name: "SwiftDuet", package: "SwiftDuet"),
            ],
            resources: [.copy("Frontend")]
        ),
    ]
)
