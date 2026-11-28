import Foundation
import Capacitor
import StoreKit
import UIKit
import WidgetKit

@objc(UpwordWidgetBridgePlugin)
public final class UpwordWidgetBridgePlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "UpwordWidgetBridgePlugin"
    public let jsName = "UpwordWidgets"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "setSnapshot", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "takeRoute", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "requestReview", returnType: CAPPluginReturnPromise),
    ]

    public override func load() {
        NotificationCenter.default.addObserver(
            self, selector: #selector(routeQueued), name: UpwordWidgetNavigation.didQueueRoute, object: nil
        )
    }

    deinit {
        NotificationCenter.default.removeObserver(self)
    }

    @objc private func routeQueued() {
        bridge?.triggerWindowJSEvent(eventName: "upwordWidgetRouteQueued", data: "{}")
    }

    @objc func takeRoute(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            if let route = UpwordWidgetNavigation.take() {
                call.resolve(["route": route.rawValue])
            } else {
                call.resolve()
            }
        }
    }

    @objc func requestReview(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            let scenes = UIApplication.shared.connectedScenes.compactMap { $0 as? UIWindowScene }
            guard let targetScene = scenes.first(where: { $0.activationState == .foregroundActive }) ?? scenes.first else {
                call.resolve(["requested": false])
                return
            }
            SKStoreReviewController.requestReview(in: targetScene)
            call.resolve(["requested": true])
        }
    }

    @objc func setSnapshot(_ call: CAPPluginCall) {
        guard let defaults = UpwordWidgetSnapshot.defaults else {
            call.reject("Widget App Group unavailable")
            return
        }

        let current = defaults.data(forKey: UpwordWidgetSnapshot.key)
        if let payload = call.getString("payload") {
            let data = Data(payload.utf8)
            guard data.count <= 4096,
                  let snapshot = try? JSONDecoder().decode(UpwordWidgetSnapshot.self, from: data),
                  let encoded = try? JSONEncoder().encode(snapshot) else {
                call.reject("Invalid widget snapshot")
                return
            }
            let previous = current.flatMap { try? JSONDecoder().decode(UpwordWidgetSnapshot.self, from: $0) }
            if previous != snapshot {
                defaults.set(encoded, forKey: UpwordWidgetSnapshot.key)
                WidgetCenter.shared.reloadAllTimelines()
            }
        } else if current != nil {
            defaults.removeObject(forKey: UpwordWidgetSnapshot.key)
            WidgetCenter.shared.reloadAllTimelines()
        }
        call.resolve()
    }
}
