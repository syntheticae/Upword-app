import AppIntents

@available(iOS 18.0, *)
enum UpwordControlDestination: String, AppEnum {
    case learn, assessment, mistakes, sprint

    static let typeDisplayRepresentation = TypeDisplayRepresentation(name: "Bagian Upword")
    static let caseDisplayRepresentations: [Self: DisplayRepresentation] = [
        .learn: "Latihan",
        .assessment: "Ujian",
        .mistakes: "Bank Khilaf",
        .sprint: "Sprint 5 Soal",
    ]

    var route: UpwordWidgetRoute {
        switch self {
        case .learn: return .learn
        case .assessment: return .assessment
        case .mistakes: return .mistakes
        case .sprint: return .sprint
        }
    }
}

@available(iOS 18.0, *)
struct OpenUpwordIntent: OpenIntent {
    static let title: LocalizedStringResource = "Buka Upword"

    @Parameter(title: "Bagian")
    var target: UpwordControlDestination

    init() {}

    init(target: UpwordControlDestination) {
        self.target = target
    }

    @MainActor
    func perform() async throws -> some IntentResult {
        UpwordWidgetNavigation.queue(target.route)
        return .result()
    }
}
