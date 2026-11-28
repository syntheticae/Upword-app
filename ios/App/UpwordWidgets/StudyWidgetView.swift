import SwiftUI
import WidgetKit

struct StudyWidgetView: View {
    let metric: StudyWidget
    let entry: StudyEntry
    @Environment(\.widgetFamily) private var family

    var body: some View {
        if #available(iOS 16.0, *), family == .accessoryCircular ||
            family == .accessoryRectangular || family == .accessoryInline {
            StudyAccessoryView(metric: metric, entry: entry)
        } else if #available(iOS 17.0, *) {
            StudyRenderedHome(metric: metric, entry: entry, palette: palette)
        } else {
            StudyHomeView(metric: metric, entry: entry, palette: palette)
                .padding(14)
                .background(StudyCardSurface(palette: palette))
        }
    }

    private var palette: StudyCardPalette {
        switch metric {
        case .countdown: return .crimson
        case .dailyGoal, .roadmap: return .dune
        case .activity, .missions: return .graphite
        case .review: return .rose
        case .accuracy: return .mauve
        }
    }
}

@available(iOS 17.0, *)
private struct StudyRenderedHome: View {
    let metric: StudyWidget
    let entry: StudyEntry
    let palette: StudyCardPalette
    @Environment(\.widgetRenderingMode) private var renderingMode
    @Environment(\.showsWidgetContainerBackground) private var showsBackground

    var body: some View {
        StudyHomeView(
            metric: metric, entry: entry,
            palette: renderingMode == .fullColor && showsBackground ? palette : .system
        )
        .containerBackground(for: .widget) { StudyCardSurface(palette: palette) }
    }
}

private struct StudyHomeView: View {
    let metric: StudyWidget
    let entry: StudyEntry
    let palette: StudyCardPalette
    @Environment(\.widgetFamily) private var family

    private var isMedium: Bool { family == .systemMedium }

    var body: some View {
        VStack(alignment: .leading, spacing: 7) {
            HStack(spacing: 5) {
                Text(metric.title)
                    .font(.system(size: 12, weight: .semibold))
                    .lineLimit(1)
                    .minimumScaleFactor(0.75)
                Spacer(minLength: 2)
                Image(systemName: metric.symbol)
                    .font(.system(size: 11, weight: .semibold))
                    .padding(5)
                    .background(palette.ink.opacity(0.09), in: Circle())
                    .accessibilityHidden(true)
            }
            .foregroundStyle(palette.ink.opacity(0.80))

            if let snapshot = entry.snapshot {
                detail(snapshot)
                    .frame(maxWidth: .infinity, maxHeight: .infinity)
                    .privacySensitive()
            } else {
                VStack(alignment: .leading, spacing: 3) {
                    Text("Buka Upword")
                        .font(.system(size: 22, weight: .semibold))
                    Text("untuk memuat progresmu")
                        .font(.system(size: 11, weight: .medium))
                        .foregroundStyle(palette.ink.opacity(0.74))
                }
                .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .bottomLeading)
            }
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity)
        .foregroundStyle(palette.ink)
    }

    @ViewBuilder
    private func detail(_ snapshot: UpwordWidgetSnapshot) -> some View {
        switch metric {
        case .countdown:
            countdown
        case .dailyGoal:
            dailyGoal(snapshot)
        case .missions:
            missions(snapshot)
        case .activity:
            activity
        case .accuracy:
            accuracy(snapshot)
        case .roadmap:
            roadmap(snapshot)
        case .review:
            review(snapshot)
        }
    }

    private var countdown: some View {
        VStack(spacing: 4) {
            if let days = entry.daysToExam {
                if days > 0 {
                    StudyFigure(value: "\(days)", unit: "hari", size: isMedium ? 54 : 46)
                } else {
                    Text(days == 0 ? "Hari ini" : "Sudah lewat")
                        .font(.system(size: isMedium ? 38 : 25, weight: .semibold))
                        .lineLimit(1)
                        .minimumScaleFactor(0.75)
                }
                if let date = entry.examDate {
                    Text(date, format: .dateTime.day().month(.abbreviated).locale(Locale(identifier: "id_ID")))
                        .font(.system(size: 11, weight: .medium))
                        .foregroundStyle(palette.ink.opacity(0.75))
                }
            } else {
                Text("Atur tanggal ujian")
                    .font(.system(size: 17, weight: .semibold))
            }
        }
    }

    @ViewBuilder
    private func dailyGoal(_ snapshot: UpwordWidgetSnapshot) -> some View {
        let minutes = entry.todayMinutes
        let ratio = Double(minutes) / Double(max(1, snapshot.dailyGoal))
        if isMedium {
            HStack {
                VStack(alignment: .leading, spacing: 4) {
                    StudyFigure(value: "\(minutes)", unit: "menit", size: 45)
                    caption(ratio >= 1 ? "Target tercapai" : "Target \(snapshot.dailyGoal) menit")
                }
                Spacer(minLength: 10)
                StudyRing(progress: ratio, palette: palette) {
                    Image(systemName: ratio >= 1 ? "checkmark" : "timer")
                        .font(.system(size: 21, weight: .medium))
                }
                .frame(width: 76, height: 76)
                .accessibilityHidden(true)
            }
        } else {
            VStack(spacing: 3) {
                StudyRing(progress: ratio, palette: palette) {
                    Text(minutes.formatted()).font(.system(size: 29, weight: .semibold)).monospacedDigit()
                        .lineLimit(1).minimumScaleFactor(0.52).padding(9)
                }
                .frame(maxWidth: 65, maxHeight: 65)
                caption("dari \(snapshot.dailyGoal) menit")
            }
            .accessibilityElement(children: .combine)
            .accessibilityLabel("\(minutes) dari \(snapshot.dailyGoal) menit belajar")
        }
    }

    private func missions(_ snapshot: UpwordWidgetSnapshot) -> some View {
        VStack(alignment: .leading, spacing: 5) {
            Spacer(minLength: 0)
            StudyFigure(value: "\(entry.missionsDone)/\(snapshot.missionsTotal)", size: isMedium ? 43 : 36)
            caption(entry.missionsDone == snapshot.missionsTotal ? "Semua misi selesai" : "Misi selesai")
            HStack(spacing: 5) {
                ForEach(0..<snapshot.missionsTotal, id: \.self) { index in
                    let done = index < entry.missionsDone
                    Capsule()
                        .fill(done ? palette.highlight : palette.ink.opacity(0.14))
                        .frame(height: 6)
                }
            }
            .padding(.top, 3)
            .accessibilityHidden(true)
        }
    }

    @ViewBuilder
    private var activity: some View {
        let week = entry.week
        let minutes = week.reduce(0) { $0 + $1.minutes }
        let sessions = week.reduce(0) { $0 + $1.sessions }
        let chart = StudyActivityChart(days: week, palette: palette)
        if isMedium {
            HStack(alignment: .center, spacing: 12) {
                VStack(alignment: .leading, spacing: 4) {
                    StudyFigure(value: minutes.formatted(), unit: "menit", size: 39)
                    caption("\(sessions) sesi belajar")
                }
                .frame(maxWidth: .infinity, alignment: .leading)
                chart.frame(maxWidth: .infinity)
            }
        } else {
            VStack(alignment: .leading, spacing: 4) {
                StudyFigure(value: minutes.formatted(), unit: "menit", size: 25)
                chart
            }
        }
    }

    private func accuracy(_ snapshot: UpwordWidgetSnapshot) -> some View {
        VStack(alignment: .leading, spacing: 5) {
            Spacer(minLength: 0)
            if let accuracy = snapshot.accuracy {
                StudyFigure(value: "\(accuracy)%", size: isMedium ? 48 : 39)
                caption("Target \(snapshot.targetAccuracy)%")
                StudyTrack(progress: Double(accuracy) / 100, palette: palette, target: Double(snapshot.targetAccuracy) / 100)
                    .padding(.top, 3)
            } else {
                Text("Belum ada sesi")
                    .font(.system(size: 18, weight: .semibold))
                caption("Nilai akan muncul setelah latihan")
            }
        }
    }

    private func roadmap(_ snapshot: UpwordWidgetSnapshot) -> some View {
        VStack(alignment: .leading, spacing: 5) {
            Spacer(minLength: 0)
            StudyFigure(value: "\(snapshot.modulesDone)/\(snapshot.modulesTotal)", size: isMedium ? 48 : 38)
            caption("Modul dikuasai")
            StudyTrack(progress: Double(snapshot.modulesDone) / Double(max(1, snapshot.modulesTotal)), palette: palette)
                .padding(.top, 3)
        }
    }

    private func review(_ snapshot: UpwordWidgetSnapshot) -> some View {
        VStack(alignment: .leading, spacing: 4) {
            Spacer(minLength: 0)
            StudyFigure(value: snapshot.mistakeCount.formatted(), unit: "item", size: isMedium ? 52 : 44)
            caption(snapshot.mistakeCount == 0 ? "Bank Khilaf kosong" : "Siap diulang")
        }
    }

    private func caption(_ label: LocalizedStringKey) -> some View {
        Text(label)
            .font(.system(size: 11, weight: .medium))
            .foregroundStyle(palette.ink.opacity(0.75))
            .lineLimit(2)
            .minimumScaleFactor(0.8)
    }
}

@available(iOS 16.0, *)
private struct StudyAccessoryView: View {
    let metric: StudyWidget
    let entry: StudyEntry
    @Environment(\.widgetFamily) private var family

    private var summary: (value: String, detail: String, progress: Double?) {
        guard let snapshot = entry.snapshot else { return ("-", "Buka Upword", nil) }
        switch metric {
        case .countdown:
            guard let days = entry.daysToExam else { return ("-", "Atur tanggal ujian", nil) }
            if days == 0 { return ("H", "Ujian hari ini", nil) }
            if days < 0 { return ("-", "Tanggal ujian lewat", nil) }
            return (days.formatted(), "Ujian \(days) hari lagi", nil)
        case .dailyGoal:
            return ("\(entry.todayMinutes)", "\(entry.todayMinutes) / \(snapshot.dailyGoal) menit",
                    Double(entry.todayMinutes) / Double(max(1, snapshot.dailyGoal)))
        case .missions:
            let label = "\(entry.missionsDone)/\(snapshot.missionsTotal)"
            return (label, "\(label) misi selesai", Double(entry.missionsDone) / Double(max(1, snapshot.missionsTotal)))
        case .activity:
            let days = entry.week.filter { $0.sessions > 0 }.count
            return ("\(days)/7", "\(days) dari 7 hari aktif", Double(days) / 7)
        case .accuracy:
            guard let accuracy = snapshot.accuracy else { return ("-", "Belum ada sesi", nil) }
            return ("\(accuracy)%", "\(accuracy)% · Target \(snapshot.targetAccuracy)%", Double(accuracy) / 100)
        case .roadmap, .review:
            return ("-", "Buka Upword", nil)
        }
    }

    var body: some View {
        Group {
            if #available(iOS 17.0, *) {
                content.containerBackground(for: .widget) { Color.clear }
            } else {
                content
            }
        }
        .privacySensitive()
    }

    @ViewBuilder
    private var content: some View {
        let summary = summary
        switch family {
        case .accessoryCircular:
            if let progress = summary.progress {
                Gauge(value: min(1, max(0, progress))) {
                    Text(metric.title)
                } currentValueLabel: {
                    Text(summary.value)
                        .font(.system(size: 14, weight: .semibold))
                        .monospacedDigit().lineLimit(1).minimumScaleFactor(0.60)
                }
                .gaugeStyle(.accessoryCircular)
                .accessibilityLabel(Text(summary.detail))
            } else {
                ZStack {
                    AccessoryWidgetBackground()
                    VStack(spacing: 1) {
                        Image(systemName: metric.symbol).font(.system(size: 11))
                        Text(summary.value)
                            .font(.system(size: 17, weight: .semibold))
                            .monospacedDigit().lineLimit(1).minimumScaleFactor(0.65)
                    }
                    .padding(4)
                }
                .accessibilityElement(children: .ignore)
                .accessibilityLabel(Text(summary.detail))
            }
        case .accessoryInline:
            Label {
                Text(summary.detail)
            } icon: {
                Image(systemName: metric.symbol)
            }
        default:
            VStack(alignment: .leading, spacing: 3) {
                Label(metric.title, systemImage: metric.symbol)
                    .font(.system(size: 12, weight: .semibold))
                    .widgetAccentable()
                    .lineLimit(1)
                    .minimumScaleFactor(0.75)
                Text(summary.detail)
                    .font(.system(size: 13, weight: .medium))
                    .monospacedDigit()
                    .lineLimit(1)
                    .minimumScaleFactor(0.75)
                if let progress = summary.progress {
                    StudyTrack(progress: progress, palette: .graphite)
                }
            }
            .frame(maxWidth: .infinity, alignment: .leading)
        }
    }
}
