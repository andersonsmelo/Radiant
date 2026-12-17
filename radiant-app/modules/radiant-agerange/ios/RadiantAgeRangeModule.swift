import ExpoModulesCore
import UIKit
#if canImport(DeclaredAgeRange)
import DeclaredAgeRange
#endif

/**
 Faixa etária declarada da Apple (lei do Texas SB 2420 e semelhantes).

 O módulo só pergunta quando a Apple diz que a regra vale para este usuário
 (`isEligibleForAgeFeatures`, iOS 26.2). Fora disso responde `notRequired` sem
 mostrar nada. Nunca lança: toda falha volta como `unavailable`, para o app
 abrir do mesmo jeito.

 Privacidade: a faixa atravessa a fronteira como dois números e não é gravada
 nem enviada por este arquivo.
 */
public final class RadiantAgeRangeModule: Module {
  public func definition() -> ModuleDefinition {
    Name("RadiantAgeRange")

    AsyncFunction("requestAgeRange") { () async -> [String: Any] in
      await Self.perguntar()
    }
  }

  @MainActor
  private static func perguntar() async -> [String: Any] {
    #if canImport(DeclaredAgeRange)
    guard #available(iOS 26.2, *) else { return ["status": "notRequired"] }
    do {
      guard try await AgeRangeService.shared.isEligibleForAgeFeatures else { return ["status": "notRequired"] }
      guard let tela = telaDoTopo() else { return ["status": "unavailable", "reason": "no-view-controller"] }
      switch try await AgeRangeService.shared.requestAgeRange(ageGates: 13, 18, in: tela) {
      case .declinedSharing:
        return ["status": "declined"]
      case .sharing(let faixa):
        return ["status": "shared", "lowerBound": faixa.lowerBound as Any, "upperBound": faixa.upperBound as Any]
      @unknown default:
        return ["status": "unavailable", "reason": "unknown-response"]
      }
    } catch {
      return ["status": "unavailable", "reason": String(describing: error)]
    }
    #else
    return ["status": "notRequired"]
    #endif
  }

  @MainActor
  private static func telaDoTopo() -> UIViewController? {
    let cena = UIApplication.shared.connectedScenes
      .compactMap { $0 as? UIWindowScene }
      .first { $0.activationState == .foregroundActive }
    var tela = cena?.windows.first { $0.isKeyWindow }?.rootViewController
    while let apresentada = tela?.presentedViewController { tela = apresentada }
    return tela
  }
}
