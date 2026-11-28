import Foundation

enum UpwordWidgetRoute: String {
    case home, learn, assessment, stats, roadmap, mistakes, sprint

    var url: URL {
        URL(string: "upword://widget/\(rawValue)")!
    }

    init?(url: URL) {
        guard url.scheme == "upword", url.host == "widget",
              url.query == nil, url.fragment == nil,
              let route = Self(rawValue: String(url.path.dropFirst())),
              url.path == "/\(route.rawValue)" else { return nil }
        self = route
    }
}

@MainActor
enum UpwordWidgetNavigation {
    nonisolated static let didQueueRoute = Notification.Name("UpwordWidgets.didQueueRoute")
    private static var pending: UpwordWidgetRoute?

    static func queue(_ route: UpwordWidgetRoute) {
        pending = route
        NotificationCenter.default.post(name: didQueueRoute, object: nil)
    }

    static func take() -> UpwordWidgetRoute? {
        defer { pending = nil }
        return pending
    }
}
