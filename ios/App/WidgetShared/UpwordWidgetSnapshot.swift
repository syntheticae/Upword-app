import Foundation

struct UpwordWidgetSnapshot: Codable, Equatable {
    struct Activity: Codable, Equatable, Identifiable {
        let day: String
        let minutes: Int
        let sessions: Int

        var id: String { day }
    }

    let day: String
    let examDate: String
    let dailyGoal: Int
    let activity: [Activity]
    let accuracy: Int?
    let targetAccuracy: Int
    let missionsDone: Int
    let missionsTotal: Int
    let modulesDone: Int
    let modulesTotal: Int
    let mistakeCount: Int

    static let suite = "group.com.syntheticae.upword"
    static let key = "widget.studySnapshot.v1"

    static var defaults: UserDefaults? { UserDefaults(suiteName: suite) }

    static func load() -> Self? {
        guard let data = defaults?.data(forKey: key) else { return nil }
        return try? JSONDecoder().decode(Self.self, from: data)
    }
}
