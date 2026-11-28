import SwiftUI
import WidgetKit

enum StudyWidget: String {
    case countdown, dailyGoal, missions, activity, accuracy, roadmap, review

    var kind: String { "com.syntheticae.upword.widgets.\(rawValue)" }

    var title: LocalizedStringKey {
        switch self {
        case .countdown: return "Target Ujian"
        case .dailyGoal: return "Target Belajar"
        case .missions: return "Misi Hari Ini"
        case .activity: return "Aktivitas 7 Hari"
        case .accuracy: return "Akurasi"
        case .roadmap: return "Roadmap"
        case .review: return "Bank Khilaf"
        }
    }

    var description: LocalizedStringKey {
        switch self {
        case .countdown: return "Lihat berapa hari lagi menuju target ujian bahasa Inggrismu."
        case .dailyGoal: return "Pantau menit belajar bahasa Inggris hari ini dan targetmu."
        case .missions: return "Lihat progres misi belajar harianmu."
        case .activity: return "Lihat menit belajar dan sesi dalam tujuh hari terakhir."
        case .accuracy: return "Bandingkan rata-rata skor dengan target akurasimu."
        case .roadmap: return "Lihat jumlah modul inti yang sudah kamu kuasai."
        case .review: return "Lihat jumlah item di Bank Khilaf yang siap diulang."
        }
    }

    var symbol: String {
        switch self {
        case .countdown: return "calendar"
        case .dailyGoal: return "timer"
        case .missions: return "checklist"
        case .activity: return "chart.bar.xaxis"
        case .accuracy: return "scope"
        case .roadmap: return "map"
        case .review: return "arrow.counterclockwise"
        }
    }

    var route: UpwordWidgetRoute {
        switch self {
        case .countdown, .missions: return .home
        case .dailyGoal: return .learn
        case .activity, .accuracy: return .stats
        case .roadmap: return .roadmap
        case .review: return .mistakes
        }
    }

    var families: [WidgetFamily] {
        let home: [WidgetFamily] = [.systemSmall, .systemMedium]
        if #available(iOS 16.0, *) {
            switch self {
            case .countdown: return home + [.accessoryCircular, .accessoryRectangular, .accessoryInline]
            case .dailyGoal, .missions, .activity, .accuracy:
                return home + [.accessoryCircular, .accessoryRectangular]
            case .roadmap, .review: return home
            }
        }
        return home
    }
}

struct UpwordStudyWidget: Widget {
    let metric: StudyWidget

    init() { self.init(metric: .countdown) }

    init(metric: StudyWidget) {
        self.metric = metric
    }

    var body: some WidgetConfiguration {
        StaticConfiguration(kind: metric.kind, provider: StudyTimelineProvider()) { entry in
            StudyWidgetView(metric: metric, entry: entry)
                .widgetURL(metric.route.url)
        }
        .configurationDisplayName(metric.title)
        .description(Text(metric.description))
        .supportedFamilies(metric.families)
    }
}

@available(iOS 18.0, *)
struct UpwordQuickControl: ControlWidget {
    let destination: UpwordControlDestination

    init() { self.init(destination: .learn) }

    init(destination: UpwordControlDestination) {
        self.destination = destination
    }

    private var title: LocalizedStringResource {
        switch destination {
        case .learn: return "Latihan"
        case .assessment: return "Ujian"
        case .mistakes: return "Bank Khilaf"
        case .sprint: return "Sprint 5 Soal"
        }
    }

    private var symbol: String {
        switch destination {
        case .learn: return "book"
        case .assessment: return "stopwatch"
        case .mistakes: return "arrow.counterclockwise"
        case .sprint: return "bolt.fill"
        }
    }

    var body: some ControlWidgetConfiguration {
        StaticControlConfiguration(kind: "com.syntheticae.upword.widgets.open.\(destination.rawValue)") {
            ControlWidgetButton(action: OpenUpwordIntent(target: destination)) {
                Label {
                    Text(title)
                } icon: {
                    Image(systemName: symbol)
                }
            }
        }
        .displayName(title)
        .description("Buka bagian ini di Upword.")
    }
}

@main
struct UpwordWidgetsBundle: WidgetBundle {
    @available(iOS 18.0, *)
    @WidgetBundleBuilder
    private var quickControls: some Widget {
        UpwordQuickControl(destination: .learn)
        UpwordQuickControl(destination: .assessment)
        UpwordQuickControl(destination: .mistakes)
        UpwordQuickControl(destination: .sprint)
    }

    var body: some Widget {
        UpwordStudyWidget(metric: .countdown)
        UpwordStudyWidget(metric: .dailyGoal)
        UpwordStudyWidget(metric: .missions)
        UpwordStudyWidget(metric: .activity)
        UpwordStudyWidget(metric: .accuracy)
        UpwordStudyWidget(metric: .roadmap)
        UpwordStudyWidget(metric: .review)
        if #available(iOS 18.0, *) { quickControls }
    }
}
