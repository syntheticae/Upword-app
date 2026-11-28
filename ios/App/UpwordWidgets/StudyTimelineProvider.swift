import Foundation
import WidgetKit

struct StudyEntry: TimelineEntry {
    let date: Date
    let snapshot: UpwordWidgetSnapshot?

    static func calendar() -> Calendar {
        var calendar = Calendar(identifier: .gregorian)
        calendar.timeZone = .current
        return calendar
    }

    static func dayKey(_ date: Date, calendar: Calendar) -> String {
        let parts = calendar.dateComponents([.year, .month, .day], from: date)
        return String(format: "%04d-%02d-%02d", parts.year ?? 0, parts.month ?? 0, parts.day ?? 0)
    }

    var examDate: Date? {
        guard let key = snapshot?.examDate else { return nil }
        let parts = key.split(separator: "-").compactMap { Int($0) }
        let calendar = Self.calendar()
        guard parts.count == 3,
              let date = calendar.date(from: DateComponents(year: parts[0], month: parts[1], day: parts[2])),
              Self.dayKey(date, calendar: calendar) == key else { return nil }
        return date
    }

    var daysToExam: Int? {
        guard let examDate else { return nil }
        let calendar = Self.calendar()
        return calendar.dateComponents([.day], from: calendar.startOfDay(for: date), to: examDate).day
    }

    var dayKey: String { Self.dayKey(date, calendar: Self.calendar()) }

    var todayMinutes: Int {
        snapshot?.activity.first { $0.day == dayKey }?.minutes ?? 0
    }

    var missionsDone: Int {
        guard let snapshot, snapshot.day == dayKey else { return 0 }
        return snapshot.missionsDone
    }

    var week: [Day] {
        let calendar = Self.calendar()
        let today = calendar.startOfDay(for: date)
        return (-6...0).compactMap { offset in
            guard let date = calendar.date(byAdding: .day, value: offset, to: today) else { return nil }
            let key = Self.dayKey(date, calendar: calendar)
            let activity = snapshot?.activity.first { $0.day == key }
            return Day(id: key, date: date, minutes: activity?.minutes ?? 0, sessions: activity?.sessions ?? 0)
        }
    }

    struct Day: Identifiable {
        let id: String
        let date: Date
        let minutes: Int
        let sessions: Int
    }
}

struct StudyTimelineProvider: TimelineProvider {
    func placeholder(in context: Context) -> StudyEntry {
        example(on: .now)
    }

    func getSnapshot(in context: Context, completion: @escaping (StudyEntry) -> Void) {
        let now = Date()
        completion(context.isPreview ? example(on: now) : StudyEntry(date: now, snapshot: .load()))
    }

    func getTimeline(in context: Context, completion: @escaping (Timeline<StudyEntry>) -> Void) {
        let now = Date()
        guard let snapshot = UpwordWidgetSnapshot.load() else {
            completion(Timeline(entries: [StudyEntry(date: now, snapshot: nil)], policy: .never))
            return
        }
        let calendar = StudyEntry.calendar()
        let today = calendar.startOfDay(for: now)
        let followingDays = (1...7).compactMap { calendar.date(byAdding: .day, value: $0, to: today) }
        let entries = ([now] + followingDays).map { StudyEntry(date: $0, snapshot: snapshot) }
        completion(Timeline(entries: entries, policy: .atEnd))
    }

    private func example(on date: Date) -> StudyEntry {
        let calendar = StudyEntry.calendar()
        let key: (Date) -> String = { StudyEntry.dayKey($0, calendar: calendar) }
        let activity = [15, 35, 0, 30, 20, 40, 28].enumerated().compactMap { index, minutes in
            calendar.date(byAdding: .day, value: index - 6, to: date).map {
                UpwordWidgetSnapshot.Activity(day: key($0), minutes: minutes, sessions: minutes == 0 ? 0 : 1)
            }
        }
        let examDate = calendar.date(byAdding: .day, value: 18, to: date) ?? date
        return StudyEntry(date: date, snapshot: UpwordWidgetSnapshot(
            day: key(date), examDate: key(examDate), dailyGoal: 30, activity: activity,
            accuracy: 84, targetAccuracy: 85, missionsDone: 2, missionsTotal: 3,
            modulesDone: 12, modulesTotal: 40, mistakeCount: 6
        ))
    }
}
