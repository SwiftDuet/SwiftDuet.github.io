import Foundation
import LoopbackRedirect
import SwiftDuet

@Exposed("Frontend/ClubWindow.js")
final class ClubWindow: Window {
    @Tell var message = "Members only."
    @Tell var isWaiting = false

    // MARK: Logging in

    @Invocable func logIn() {
        isWaiting = true
        Task {
            do {
                let listener = try LoopbackRedirectListener()
                Desktop.shared.openExternally(loginPage(returningTo: listener.redirectURI))
                let answer = try await listener.waitForRedirect(
                    respondingWith: "<p>You can go back to the club.</p>",
                    timeout: .seconds(300)
                )
                message = "Welcome! The club sent \(answer.query() ?? "nothing")."
            } catch {
                message = "\(error)"
            }
            isWaiting = false
        }
    }

    // MARK: The login page

    // A real club gives the address of its login page, with the address to come back to in the query.
    // This one has no site, so it sends the browser straight back, with a code.
    private func loginPage(returningTo redirectURI: URL) -> URL {
        redirectURI.appending(queryItems: [URLQueryItem(name: "code", value: "1234")])
    }

    // MARK: The site

    @Invocable func visitSite() {
        Desktop.shared.attach(SiteWindow())
    }

    // MARK: The page

    override var page: any Page {
        LocalPage(index: Bundle.module.url(forResource: "index", withExtension: "html", subdirectory: "Frontend")!)
    }

    init() {
        super.init(title: "Members' club", size: Size(width: 420, height: 240))
    }
}
