import UIKit
import AVFoundation
import Capacitor
import WebKit
import SafariServices

@objc(UpwordAuthPlugin)
public final class UpwordAuthPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "UpwordAuthPlugin"
    public let jsName = "UpwordAuth"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "hasUrlScheme", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "openOAuth", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "closeOAuth", returnType: CAPPluginReturnPromise)
    ]

    private weak var browser: SFSafariViewController?

    @objc func hasUrlScheme(_ call: CAPPluginCall) {
        let urlTypes = Bundle.main.object(forInfoDictionaryKey: "CFBundleURLTypes") as? [[String: Any]] ?? []
        let schemes = urlTypes.flatMap { $0["CFBundleURLSchemes"] as? [String] ?? [] }
        call.resolve(["registered": schemes.contains(call.getString("scheme") ?? "")])
    }

    @objc func openOAuth(_ call: CAPPluginCall) {
        guard let raw = call.getString("url"), let url = URL(string: raw), url.scheme == "https" else {
            call.reject("Invalid OAuth URL")
            return
        }
        DispatchQueue.main.async {
            guard let presenter = self.bridge?.viewController, presenter.presentedViewController == nil else {
                call.reject("OAuth browser unavailable")
                return
            }
            let controller = SFSafariViewController(url: url)
            self.browser = controller
            presenter.present(controller, animated: true) { call.resolve() }
        }
    }

    @objc func closeOAuth(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            self.browser?.dismiss(animated: true)
            self.browser = nil
            call.resolve()
        }
    }
}

private final class UpwordBridgeViewController: CAPBridgeViewController {
    override func capacitorDidLoad() {
        super.capacitorDidLoad()
        bridge?.registerPluginInstance(UpwordWidgetBridgePlugin())
        bridge?.registerPluginInstance(UpwordAuthPlugin())
        if let scrollView = webView?.scrollView {
            scrollView.bounces = false
            scrollView.showsVerticalScrollIndicator = false
            scrollView.showsHorizontalScrollIndicator = false
            scrollView.minimumZoomScale = 1.0
            scrollView.maximumZoomScale = 1.0
            scrollView.pinchGestureRecognizer?.isEnabled = false
        }
        // Ensure Listening Comprehension MP3 audio plays cleanly even when iPhone silent switch is ON
        do {
            let session = AVAudioSession.sharedInstance()
            try session.setCategory(.playback, mode: .spokenAudio, options: [.mixWithOthers])
            try session.setActive(true)
        } catch {
            // Non-fatal; fallback to default system audio session
        }
    }
}

class SceneDelegate: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?

    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options connectionOptions: UIScene.ConnectionOptions) {
        guard let windowScene = scene as? UIWindowScene else { return }

        window = UIWindow(windowScene: windowScene)
        window?.rootViewController = UpwordBridgeViewController()
        window?.makeKeyAndVisible()

        for context in connectionOptions.urlContexts {
            if let route = UpwordWidgetRoute(url: context.url) {
                UpwordWidgetNavigation.queue(route)
            }
        }
        SceneDelegateProxy.shared.scene(scene, willConnectTo: session, options: connectionOptions)
    }

    func scene(_ scene: UIScene, openURLContexts URLContexts: Set<UIOpenURLContext>) {
        let otherContexts = URLContexts.filter { context in
            guard let route = UpwordWidgetRoute(url: context.url) else { return true }
            UpwordWidgetNavigation.queue(route)
            return false
        }
        if !otherContexts.isEmpty {
            SceneDelegateProxy.shared.scene(scene, openURLContexts: otherContexts)
        }
    }

    func scene(_ scene: UIScene, continue userActivity: NSUserActivity) {
        SceneDelegateProxy.shared.scene(scene, continue: userActivity)
    }
}
