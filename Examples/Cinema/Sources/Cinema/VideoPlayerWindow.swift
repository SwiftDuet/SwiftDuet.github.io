import Foundation
import SwiftDuet

// MARK: The window

final class VideoPlayerWindow: Window {
    private let video: URL

    override var page: any Page {
        let video = video
        return LiteralPage(html: #"<video src="./video" controls></video>"#) { request in
            guard request.path == "/video" else {
                return nil
            }
            return await Self.videoResponse(for: request, url: video)
        }
    }

    init(video: URL) {
        self.video = video
        super.init(title: "Cinema", size: Size(width: 640, height: 400))
    }
}

// MARK: Serving the video

private extension VideoPlayerWindow {
    @concurrent
    static func videoResponse(for request: PageRequest, url: URL) async -> PageResponse {
        let ext = url.pathExtension
        guard request.method != .head else {
            return PageResponse(Data(), fileExtension: ext)
        }
        do {
            let handle = try FileHandle(forReadingFrom: url)
            defer { try? handle.close() }
            let length = try Int(handle.seekToEnd())
            let bytes: Range<Int>
            if let range = request.range {
                guard let resolved = range.bytes(in: length) else {
                    return .rangeNotSatisfiable(length: length)
                }
                bytes = resolved.prefix(1 << 20)
            }
            else {
                bytes = 0 ..< length
            }
            try handle.seek(toOffset: UInt64(bytes.lowerBound))
            let data = try handle.read(upToCount: bytes.count) ?? Data()
            guard data.count == bytes.count else {
                return .notFound
            }
            return request.range == nil
                ? PageResponse(data, fileExtension: ext)
                : .part(data, at: bytes.lowerBound, of: length, fileExtension: ext)
        }
        catch {
            return .notFound
        }
    }
}
