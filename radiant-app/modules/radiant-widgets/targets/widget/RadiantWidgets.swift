import SwiftUI
import WidgetKit

// Widgets da tela inicial (ADR 2026-11-15). O app grava o retrato em
// `radiant.widget.snapshot` no App Group, já com a linha do tempo calculada
// (`src/features/widgets/widgetSnapshot.ts`). Aqui só se lê e se desenha: a regra
// da sequência mora no JS, e nada dela é refeito em Swift.

private let appGroup = "group.com.ascendcreative.radiant.widgets"
// A mesma chave de `modules/radiant-widgets/ios/RadiantWidgetsModule.swift`, que a grava.
private let snapshotKey = "radiant.widget.snapshot"
private let knownSchemaVersion = 1
private let homeURL = URL(string: "radiantapp://")!

struct WidgetSnapshot: Decodable {
    struct Day: Decodable {
        let startsAt: Double
        let streakDays: Int
        let countsToday: Bool
        let goalCompleted: Int
        let goalTarget: Int
    }

    struct Lesson: Decodable {
        let title: String
        let url: String
    }

    let schemaVersion: Int
    let entries: [Day]
    let nextLesson: Lesson?
}

struct RadiantEntry: TimelineEntry {
    let date: Date
    /// `nil` é o estado neutro: sem retrato, ilegível ou de uma versão que este widget não conhece.
    let day: WidgetSnapshot.Day?
    let nextLesson: WidgetSnapshot.Lesson?
}

func loadSnapshot() -> WidgetSnapshot? {
    guard let raw = UserDefaults(suiteName: appGroup)?.string(forKey: snapshotKey),
          let data = raw.data(using: .utf8),
          let snapshot = try? JSONDecoder().decode(WidgetSnapshot.self, from: data),
          snapshot.schemaVersion == knownSchemaVersion,
          !snapshot.entries.isEmpty
    else { return nil }
    return snapshot
}

/// A entrada que vale agora e as futuras, cada uma na meia-noite local que o app calculou.
func timelineEntries(_ snapshot: WidgetSnapshot?, now: Date) -> [RadiantEntry] {
    guard let snapshot else { return [RadiantEntry(date: now, day: nil, nextLesson: nil)] }
    let dated = snapshot.entries.map { (Date(timeIntervalSince1970: $0.startsAt / 1000), $0) }
    // Relógio atrasado em relação ao retrato: vale a primeira entrada.
    let current = dated.lastIndex { $0.0 <= now } ?? 0
    var result = [RadiantEntry(date: now, day: dated[current].1, nextLesson: snapshot.nextLesson)]
    for (date, day) in dated[(current + 1)...] {
        result.append(RadiantEntry(date: date, day: day, nextLesson: snapshot.nextLesson))
    }
    return result
}

struct RadiantProvider: TimelineProvider {
    func placeholder(in context: Context) -> RadiantEntry {
        RadiantEntry(
            date: .now,
            day: .init(startsAt: 0, streakDays: 5, countsToday: true, goalCompleted: 2, goalTarget: 3),
            nextLesson: .init(title: WidgetCopy.current.previewLesson, url: "radiantapp://")
        )
    }

    func getSnapshot(in context: Context, completion: @escaping (RadiantEntry) -> Void) {
        completion(context.isPreview ? placeholder(in: context) : timelineEntries(loadSnapshot(), now: .now)[0])
    }

    func getTimeline(in context: Context, completion: @escaping (Timeline<RadiantEntry>) -> Void) {
        // `.never`: o app pede recarga quando o dado muda, e as viradas já estão nas entradas.
        completion(Timeline(entries: timelineEntries(loadSnapshot(), now: .now), policy: .never))
    }
}

// MARK: - Textos

private struct WidgetCopy {
    let locale: Locale
    let appName: String
    let streakDay: String
    let streakDays: String
    let countedToday: String
    let keepStreak: String
    let startToday: String
    let goal: String
    let nextLesson: String
    let openPath: String
    let streakTitle: String
    let streakDescription: String
    let studyTitle: String
    let studyDescription: String
    let previewLesson: String
    let previewDetailedLesson: String

    private var english: Bool { locale.language.languageCode?.identifier == "en" }
    private var spanish: Bool { locale.language.languageCode?.identifier == "es" }

    static var current: WidgetCopy {
        // WidgetKit runs inside an extension. The app's localized name is in
        // the enclosing app bundle generated from app.json's locales.
        let appURL = Bundle.main.bundleURL.deletingLastPathComponent().deletingLastPathComponent()
        let appBundle = Bundle(url: appURL)
        let language = widgetLanguage(Locale.preferredLanguages,
            spanishEnabled: appBundle?.path(forResource: "es", ofType: "lproj") != nil)
        let english = language == "en"
        let tag = english ? "en-US" : language == "es" ? "es" : "pt-BR"
        let nameTag = language == "pt" ? widgetPortugueseNameTag(Locale.preferredLanguages) : tag
        let resources = appBundle?.path(forResource: nameTag, ofType: "lproj").flatMap(Bundle.init(path:))
        let appName = resources?.localizedString(forKey: "CFBundleDisplayName", value: nil, table: "InfoPlist")
        let name = (appName == "CFBundleDisplayName" ? nil : appName)
            ?? appBundle?.infoDictionary?["CFBundleDisplayName"] as? String
            ?? Bundle.main.object(forInfoDictionaryKey: "CFBundleDisplayName") as? String
            ?? ""
        if language == "es" {
            return WidgetCopy(locale: Locale(identifier: tag), appName: name, streakDay: "día seguido",
                streakDays: "días seguidos", countedToday: "Hoy ya cuenta", keepStreak: "Estudia hoy para mantener la racha",
                startToday: "Empieza hoy", goal: "Meta diaria", nextLesson: "Próxima lección", openPath: "Abre la ruta",
                streakTitle: "Racha", streakDescription: "Tus días seguidos y si hoy ya cuenta.",
                studyTitle: "Estudio del día", studyDescription: "Racha, meta diaria y la próxima lección.",
                previewLesson: "Proyecciones de tórax", previewDetailedLesson: "Proyecciones de tórax PA y lateral")
        }
        return english
            ? WidgetCopy(locale: Locale(identifier: tag), appName: name, streakDay: "day in a row",
                streakDays: "days in a row", countedToday: "Today counts", keepStreak: "Study to keep your streak",
                startToday: "Start today", goal: "Daily Goal", nextLesson: "Next Lesson", openPath: "Open Study Path",
                streakTitle: "Streak", streakDescription: "Your study streak and whether today counts.",
                studyTitle: "Today’s Study", studyDescription: "Your streak, daily goal, and next lesson.",
                previewLesson: "Chest projections", previewDetailedLesson: "PA and lateral chest projections")
            : WidgetCopy(locale: Locale(identifier: tag), appName: name, streakDay: "dia seguido",
                streakDays: "dias seguidos", countedToday: "Hoje já conta", keepStreak: "Estude hoje para manter",
                startToday: "Comece hoje", goal: "Meta do dia", nextLesson: "Próxima aula", openPath: "Abra a trilha",
                streakTitle: "Sequência", streakDescription: "Seus dias seguidos e se hoje já conta.",
                studyTitle: "Estudo do dia", studyDescription: "Sequência, meta do dia e a próxima aula.",
                previewLesson: "Incidências de tórax", previewDetailedLesson: "Incidências de tórax em PA e perfil")
    }

    func number(_ value: Int) -> String {
        value.formatted(.number.locale(locale).grouping(english ? .automatic : .never))
    }

    func goalCount(_ completed: Int, _ target: Int) -> String {
        english ? "\(number(completed)) of \(number(target))" : "\(number(completed)) de \(number(target))"
    }

    var openApp: String { english ? "Open \(appName)" : spanish ? "Abre \(appName)" : "Abra o \(appName)" }

    var neutralAccessibility: String {
        if spanish { return "\(appName). Abre la app para ver tu racha." }
        return english ? "\(appName). Open the app to see your streak." : "\(appName). Abra o app para ver sua sequência."
    }

    func streakAccessibility(_ days: Int) -> String {
        let count = "\(number(days)) \(days == 1 ? streakDay : streakDays)"
        if spanish { return "Racha de \(count)" }
        return english ? "Study streak: \(count)" : "Sequência de \(count)"
    }
}

private func todayLabel(_ day: WidgetSnapshot.Day, copy: WidgetCopy) -> String {
    if day.countsToday { return copy.countedToday }
    return day.streakDays > 0 ? copy.keepStreak : copy.startToday
}

func accessibilitySummary(_ entry: RadiantEntry, medium: Bool) -> String {
    let copy = WidgetCopy.current
    guard let day = entry.day else { return copy.neutralAccessibility }
    var parts = [copy.streakAccessibility(day.streakDays), todayLabel(day, copy: copy)]
    if medium {
        parts.append("\(copy.goal): \(copy.goalCount(day.goalCompleted, day.goalTarget))")
        if let lesson = entry.nextLesson { parts.append("\(copy.nextLesson): \(lesson.title)") }
    }
    return parts.joined(separator: ". ")
}

// MARK: - Vistas

struct NeutralView: View {
    var body: some View {
        VStack(alignment: .leading, spacing: 4) {
            Image(systemName: "flame.fill").foregroundStyle(Color("chama")).font(.title2)
            Spacer(minLength: 0)
            Text(WidgetCopy.current.openApp)
                .font(.headline)
                .foregroundStyle(Color("texto"))
                .minimumScaleFactor(0.7)
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .leading)
    }
}

struct StreakBlock: View {
    let day: WidgetSnapshot.Day

    var body: some View {
        let copy = WidgetCopy.current
        VStack(alignment: .leading, spacing: 2) {
            Image(systemName: "flame.fill")
                .font(.title3)
                .foregroundStyle(day.streakDays > 0 ? Color("chama") : Color("textoSecundario"))
            Spacer(minLength: 0)
            Text(copy.number(day.streakDays))
                .font(.system(.largeTitle, design: .rounded).weight(.bold))
                .foregroundStyle(Color("texto"))
                .minimumScaleFactor(0.5)
                .lineLimit(1)
            Text(day.streakDays == 1 ? copy.streakDay : copy.streakDays)
                .font(.caption)
                .foregroundStyle(Color("textoSecundario"))
                .lineLimit(1)
                .minimumScaleFactor(0.7)
            HStack(spacing: 4) {
                Image(systemName: day.countsToday ? "checkmark.circle.fill" : "circle")
                    .foregroundStyle(day.countsToday ? Color("sucesso") : Color("textoSecundario"))
                Text(todayLabel(day, copy: copy))
                    .foregroundStyle(Color("texto"))
                    .lineLimit(2)
                    .minimumScaleFactor(0.7)
            }
            .font(.caption2.weight(.semibold))
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .leading)
    }
}

struct SmallView: View {
    let entry: RadiantEntry

    var body: some View {
        Group {
            if let day = entry.day { StreakBlock(day: day) } else { NeutralView() }
        }
        .accessibilityElement(children: .ignore)
        .accessibilityLabel(accessibilitySummary(entry, medium: false))
        .widgetURL(homeURL)
    }
}

struct MediumView: View {
    let entry: RadiantEntry

    var body: some View {
        let copy = WidgetCopy.current
        Group {
            if let day = entry.day {
                HStack(alignment: .top, spacing: 16) {
                    StreakBlock(day: day)
                    VStack(alignment: .leading, spacing: 6) {
                        Text(copy.goal)
                            .font(.caption.weight(.semibold))
                            .foregroundStyle(Color("textoSecundario"))
                        ProgressView(value: Double(min(day.goalCompleted, day.goalTarget)), total: Double(max(day.goalTarget, 1)))
                            .tint(Color("primaria"))
                        Text(copy.goalCount(day.goalCompleted, day.goalTarget))
                            .font(.caption)
                            .foregroundStyle(Color("texto"))
                        Spacer(minLength: 0)
                        Text(copy.nextLesson)
                            .font(.caption.weight(.semibold))
                            .foregroundStyle(Color("textoSecundario"))
                        Text(entry.nextLesson?.title ?? copy.openPath)
                            .font(.subheadline.weight(.semibold))
                            .foregroundStyle(Color("texto"))
                            .lineLimit(2)
                            .minimumScaleFactor(0.7)
                    }
                    .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .leading)
                }
            } else {
                NeutralView()
            }
        }
        .accessibilityElement(children: .ignore)
        .accessibilityLabel(accessibilitySummary(entry, medium: true))
        .widgetURL(entry.nextLesson.flatMap { URL(string: $0.url) } ?? homeURL)
    }
}

struct SmallWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "RadiantStreakSmall", provider: RadiantProvider()) { entry in
            SmallView(entry: entry).containerBackground(Color("fundo"), for: .widget)
        }
        .configurationDisplayName(WidgetCopy.current.streakTitle)
        .description(WidgetCopy.current.streakDescription)
        .supportedFamilies([.systemSmall])
    }
}

struct MediumWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "RadiantStudyMedium", provider: RadiantProvider()) { entry in
            MediumView(entry: entry).containerBackground(Color("fundo"), for: .widget)
        }
        .configurationDisplayName(WidgetCopy.current.studyTitle)
        .description(WidgetCopy.current.studyDescription)
        .supportedFamilies([.systemMedium])
    }
}

@main
struct RadiantWidgetBundle: WidgetBundle {
    var body: some Widget {
        SmallWidget()
        MediumWidget()
    }
}

#Preview(as: .systemSmall) {
    SmallWidget()
} timeline: {
    RadiantEntry(date: .now, day: .init(startsAt: 0, streakDays: 5, countsToday: true, goalCompleted: 2, goalTarget: 3), nextLesson: nil)
    RadiantEntry(date: .now, day: nil, nextLesson: nil)
}

#Preview(as: .systemMedium) {
    MediumWidget()
} timeline: {
    RadiantEntry(date: .now, day: .init(startsAt: 0, streakDays: 0, countsToday: false, goalCompleted: 0, goalTarget: 3), nextLesson: .init(title: WidgetCopy.current.previewDetailedLesson, url: "radiantapp://"))
}
