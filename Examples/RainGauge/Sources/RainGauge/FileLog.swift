// On macOS, the system keeps the log, so this is for the others
#if os(Linux) || os(Windows)
    import Foundation
    import Logging
    import Synchronization

    /// Adds each message to a file, in a line of its own.
    struct FileLog: LogHandler {
        let label: String
        let file: LogFile

        // SDLogger has already left out what isn't to be written
        var logLevel = Logger.Level.trace
        var metadata = Logger.Metadata()

        subscript(metadataKey key: String) -> Logger.Metadata.Value? {
            get { metadata[key] }
            set { metadata[key] = newValue }
        }

        // MARK: A message

        func log(event: LogEvent) {
            let time = Date.now.ISO8601Format()
            file.add("\(time) \(event.level) \(label): \(event.message)")
        }

        // MARK: The end
    }

    /// A file in the user's directory for the applications' data.
    final class LogFile: Sendable {
        private let handle: Mutex<FileHandle>

        init(named name: String) throws {
            let files = FileManager.default
            let directory = try files.url(
                for: .applicationSupportDirectory, in: .userDomainMask, appropriateFor: nil, create: true
            )
            let url = directory.appending(path: name)
            if !files.fileExists(atPath: url.path) {
                _ = files.createFile(atPath: url.path, contents: nil)
            }
            let handle = try FileHandle(forWritingTo: url)
            try handle.seekToEnd()
            self.handle = Mutex(handle)
        }

        func add(_ line: String) {
            handle.withLock { handle in
                try? handle.write(contentsOf: Data("\(line)\n".utf8))
            }
        }
    }
#endif
