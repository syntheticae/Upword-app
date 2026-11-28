import SwiftUI

enum StudyCardPalette {
    case dune, graphite, mauve, rose, crimson, system

    var ink: Color {
        switch self {
        case .system: return .primary
        default: return .white
        }
    }

    var highlight: Color {
        switch self {
        case .dune: return Color(red: 0.969, green: 1.0, blue: 0.722) // #F7FFB8
        case .graphite: return Color(red: 0.843, green: 0.843, blue: 0.859) // #D7D7DB
        case .rose: return Color(red: 1.0, green: 0.592, blue: 0.792) // #FF97CA
        case .mauve: return Color(red: 0.859, green: 0.667, blue: 0.957) // #DBAAF4
        case .crimson: return Color(red: 0.95, green: 0.55, blue: 0.42)
        case .system: return .primary
        }
    }

    var base: Color {
        switch self {
        case .dune: return Color(red: 0.043, green: 0.047, blue: 0.031)
        case .graphite: return Color(red: 0.043, green: 0.047, blue: 0.059)
        case .rose: return Color(red: 0.047, green: 0.024, blue: 0.039)
        case .mauve: return Color(red: 0.039, green: 0.024, blue: 0.059)
        case .crimson: return Color(red: 0.169, green: 0.016, blue: 0.016)
        case .system: return .clear
        }
    }

    var halo: Color {
        switch self {
        case .dune: return Color(red: 0.72, green: 0.76, blue: 0.46)
        case .graphite: return Color(red: 0.50, green: 0.51, blue: 0.55)
        case .rose: return Color(red: 0.68, green: 0.30, blue: 0.49)
        case .mauve: return Color(red: 0.52, green: 0.34, blue: 0.68)
        case .crimson: return Color(red: 0.84, green: 0.38, blue: 0.16)
        case .system: return .clear
        }
    }
}

struct StudyCardSurface: View {
    let palette: StudyCardPalette

    var body: some View {
        ZStack {
            palette.base
            GeometryReader { proxy in
                let radius = max(proxy.size.width, proxy.size.height)
                RadialGradient(
                    colors: [palette.halo.opacity(0.68), palette.halo.opacity(0.18), .clear],
                    center: UnitPoint(x: 0.5, y: -0.08),
                    startRadius: 0, endRadius: radius * 0.78
                )
            }
            ContainerRelativeShape()
                .strokeBorder(
                    LinearGradient(colors: [.white.opacity(0.45), .clear, .white.opacity(0.20)],
                                   startPoint: .topLeading, endPoint: .bottomTrailing),
                    lineWidth: 1
                )
        }
        .accessibilityHidden(true)
    }
}

struct StudyFigure: View {
    let value: String
    var unit: LocalizedStringKey? = nil
    let size: CGFloat

    var body: some View {
        HStack(alignment: .firstTextBaseline, spacing: 4) {
            Text(value)
                .font(.system(size: size, weight: .semibold))
                .monospacedDigit()
                .tracking(-size * 0.045)
                .lineLimit(1)
                .minimumScaleFactor(0.54)
            if let unit {
                Text(unit)
                    .font(.system(size: 11, weight: .medium))
                    .opacity(0.76)
                    .fixedSize()
            }
        }
        .accessibilityElement(children: .combine)
    }
}

struct StudyTrack: View {
    let progress: Double
    let palette: StudyCardPalette
    var target: Double? = nil

    var body: some View {
        GeometryReader { proxy in
            let width = proxy.size.width
            ZStack(alignment: .leading) {
                Capsule().fill(palette.ink.opacity(0.18))
                Capsule()
                    .fill(palette.highlight)
                    .frame(width: width * min(1, max(0, progress)))
                if let target {
                    Capsule()
                        .fill(palette.ink)
                        .frame(width: 2, height: 10)
                        .offset(x: max(0, (width - 2) * min(1, max(0, target))))
                }
            }
        }
        .frame(height: 5)
        .accessibilityHidden(true)
    }
}

struct StudyRing<Center: View>: View {
    let progress: Double
    let palette: StudyCardPalette
    @ViewBuilder let center: () -> Center

    var body: some View {
        ZStack {
            Circle().strokeBorder(palette.ink.opacity(0.17), lineWidth: 5)
            Circle().inset(by: 2.5)
                .trim(from: 0, to: min(1, max(0, progress)))
                .stroke(
                    AngularGradient(colors: [palette.highlight, palette.ink, palette.highlight],
                                    center: .center),
                    style: StrokeStyle(lineWidth: 5, lineCap: .round)
                )
                .rotationEffect(.degrees(-90))
            center()
        }
        .aspectRatio(1, contentMode: .fit)
    }
}

struct StudyActivityChart: View {
    let days: [StudyEntry.Day]
    let palette: StudyCardPalette

    var body: some View {
        let maxMinutes = max(1, days.map(\.minutes).max() ?? 1)
        GeometryReader { proxy in
            HStack(alignment: .bottom, spacing: 4) {
                ForEach(days) { day in
                    VStack(spacing: 3) {
                        Capsule()
                            .fill(LinearGradient(
                                colors: [palette.highlight, palette.highlight.opacity(0.38)],
                                startPoint: .top, endPoint: .bottom
                            ))
                            .opacity(day.minutes == 0 ? 0.30 : 1)
                            .frame(height: max(3, (proxy.size.height - 15) * CGFloat(day.minutes) / CGFloat(maxMinutes)))
                        Text(day.date, format: .dateTime.weekday(.narrow).locale(Locale(identifier: "id_ID")))
                            .font(.system(size: 8, weight: .medium))
                            .foregroundStyle(palette.ink.opacity(0.80))
                    }
                    .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .bottom)
                    .accessibilityElement(children: .ignore)
                    .accessibilityLabel(Text(day.date, format: .dateTime.weekday(.wide).locale(Locale(identifier: "id_ID"))))
                    .accessibilityValue("\(day.minutes) menit")
                }
            }
        }
        .accessibilityElement(children: .contain)
    }
}
