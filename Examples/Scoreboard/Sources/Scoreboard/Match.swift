/// The match, which the two windows share.
@MainActor
final class Match {
    private var goals = 0
    private var watchers: [(Int) -> Void] = []

    // Calls the function now, and after every goal
    func watch(_ watcher: @escaping (Int) -> Void) {
        watchers.append(watcher)
        watcher(goals)
    }

    func addGoal() {
        goals += 1
        for watcher in watchers {
            watcher(goals)
        }
    }
}
