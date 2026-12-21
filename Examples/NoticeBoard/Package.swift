// swift-tools-version: 6.4

import PackageDescription

let package = Package(
    name: "NoticeBoard",
    platforms: [.macOS(.v14)],
    dependencies: [
        .package(url: "https://github.com/SwiftDuet/SwiftDuet.git", from: "1.4.0"),
    ],
    targets: [
        .executableTarget(
            name: "NoticeBoard",
            dependencies: [
                .product(name: "SwiftDuet", package: "SwiftDuet"),
            ],
            resources: [.copy("Frontend")]
        ),
    ]
)
