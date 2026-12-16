/// Shared state observed by both the scoreboard and remote windows.
@MainActor
final class Match {
    private var goals = 0
    private var watchers: [(Int) -> Void] = []

    // Invokes the observer immediately with the current score, then after each goal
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
