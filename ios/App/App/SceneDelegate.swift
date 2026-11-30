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

@objc(UpwordSpeechPlugin)
public final class UpwordSpeechPlugin: CAPPlugin, CAPBridgedPlugin, AVSpeechSynthesizerDelegate {
    public let identifier = "UpwordSpeechPlugin"
    public let jsName = "UpwordSpeech"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "speak", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "stop", returnType: CAPPluginReturnPromise)
    ]

    private let synthesizer = AVSpeechSynthesizer()
    private var activeCall: CAPPluginCall?

    public override func load() {
        super.load()
        synthesizer.delegate = self
    }

    private func pickVoice(for lang: String) -> AVSpeechSynthesisVoice? {
        let lower = lang.lowercased()
        let voices = AVSpeechSynthesisVoice.speechVoices().filter {
            $0.language.lowercased().hasPrefix(lower)
        }
        if #available(iOS 16.0, *) {
            if let premium = voices.first(where: { $0.quality == .premium }) { return premium }
        }
        if let enhanced = voices.first(where: { $0.quality == .enhanced }) { return enhanced }
        return voices.first ?? AVSpeechSynthesisVoice(language: lang)
    }

    @objc func speak(_ call: CAPPluginCall) {
        let text = (call.getString("text") ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
        guard !text.isEmpty else {
            call.resolve(["spoken": false])
            return
        }
        let lang = call.getString("lang") ?? "en-US"
        let jsRate = call.getFloat("rate") ?? 0.94
        // Map web rate (0.5..1.5, default 0.94) onto natural AVSpeechUtterance range
        let clampedRate = max(
            AVSpeechUtteranceMinimumSpeechRate,
            min(AVSpeechUtteranceMaximumSpeechRate, AVSpeechUtteranceDefaultSpeechRate * jsRate)
        )

        DispatchQueue.main.async {
            if self.synthesizer.isSpeaking {
                self.synthesizer.stopSpeaking(at: .immediate)
            }
            if let prev = self.activeCall {
                prev.resolve(["spoken": false, "interrupted": true])
                self.activeCall = nil
            }
            do {
                let session = AVAudioSession.sharedInstance()
                try session.setCategory(.playAndRecord, mode: .spokenAudio, options: [.defaultToSpeaker, .allowBluetoothA2DP, .mixWithOthers])
                try session.setActive(true)
            } catch {
                // Non-fatal; proceed with current session
            }

            let utterance = AVSpeechUtterance(string: text)
            utterance.voice = self.pickVoice(for: lang)
            utterance.rate = clampedRate
            utterance.pitchMultiplier = max(0.75, min(1.3, call.getFloat("pitch") ?? 1.0))
            self.activeCall = call
            self.synthesizer.speak(utterance)
        }
    }

    @objc func stop(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            if self.synthesizer.isSpeaking {
                self.synthesizer.stopSpeaking(at: .immediate)
            }
            if let prev = self.activeCall {
                prev.resolve(["spoken": false, "interrupted": true])
                self.activeCall = nil
            }
            call.resolve()
        }
    }

    public func speechSynthesizer(_ synthesizer: AVSpeechSynthesizer, didFinish utterance: AVSpeechUtterance) {
        DispatchQueue.main.async {
            self.activeCall?.resolve(["spoken": true])
            self.activeCall = nil
        }
    }

    public func speechSynthesizer(_ synthesizer: AVSpeechSynthesizer, didCancel utterance: AVSpeechUtterance) {
        DispatchQueue.main.async {
            self.activeCall?.resolve(["spoken": false, "interrupted": true])
            self.activeCall = nil
        }
    }
}

@objc(UpwordAppearancePlugin)
public final class UpwordAppearancePlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "UpwordAppearancePlugin"
    public let jsName = "UpwordAppearance"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "setTheme", returnType: CAPPluginReturnPromise)
    ]

    @objc func setTheme(_ call: CAPPluginCall) {
        let isDark = call.getBool("dark") ?? false
        DispatchQueue.main.async {
            if let vc = self.bridge?.viewController as? UpwordBridgeViewController {
                vc.applyNativeTheme(isDark: isDark)
            }
            call.resolve()
        }
    }
}

final class UpwordBridgeViewController: CAPBridgeViewController {
    private var isDarkTheme: Bool = false

    override var preferredStatusBarStyle: UIStatusBarStyle {
        return isDarkTheme ? .lightContent : .darkContent
    }

    private func disableScrollEdgeGradients() {
        guard let scrollView = webView?.scrollView else { return }
        scrollView.contentInsetAdjustmentBehavior = .never
        #if compiler(>=6.2)
        if #available(iOS 26.0, *) {
            scrollView.topEdgeEffect.isHidden = true
            scrollView.bottomEdgeEffect.isHidden = true
        }
        #else
        if scrollView.responds(to: Selector(("topEdgeEffect"))),
           let topEffect = scrollView.value(forKey: "topEdgeEffect") as? NSObject {
            topEffect.setValue(true, forKey: "hidden")
        }
        if scrollView.responds(to: Selector(("bottomEdgeEffect"))),
           let bottomEffect = scrollView.value(forKey: "bottomEdgeEffect") as? NSObject {
            bottomEffect.setValue(true, forKey: "hidden")
        }
        #endif
    }

    func applyNativeTheme(isDark: Bool) {
        isDarkTheme = isDark
        let bg = isDark
            ? UIColor(red: 9.0 / 255.0, green: 9.0 / 255.0, blue: 11.0 / 255.0, alpha: 1.0)
            : UIColor(red: 244.0 / 255.0, green: 244.0 / 255.0, blue: 246.0 / 255.0, alpha: 1.0)
        overrideUserInterfaceStyle = isDark ? .dark : .light
        view.window?.overrideUserInterfaceStyle = isDark ? .dark : .light
        view.window?.backgroundColor = bg
        view.backgroundColor = bg
        webView?.backgroundColor = bg
        webView?.underPageBackgroundColor = bg
        webView?.scrollView.backgroundColor = bg
        disableScrollEdgeGradients()
        setNeedsStatusBarAppearanceUpdate()
    }

    override func viewDidLayoutSubviews() {
        super.viewDidLayoutSubviews()
        disableScrollEdgeGradients()
    }

    override func capacitorDidLoad() {
        super.capacitorDidLoad()
        bridge?.registerPluginInstance(UpwordWidgetBridgePlugin())
        bridge?.registerPluginInstance(UpwordAuthPlugin())
        bridge?.registerPluginInstance(UpwordSpeechPlugin())
        bridge?.registerPluginInstance(UpwordAppearancePlugin())
        if let scrollView = webView?.scrollView {
            scrollView.bounces = false
            scrollView.showsVerticalScrollIndicator = false
            scrollView.showsHorizontalScrollIndicator = false
            scrollView.minimumZoomScale = 1.0
            scrollView.maximumZoomScale = 1.0
            scrollView.pinchGestureRecognizer?.isEnabled = false
        }
        disableScrollEdgeGradients()
        // Support loudspeaker playback (even on silent switch) alongside microphone capture for Speaking/Shadowing
        do {
            let session = AVAudioSession.sharedInstance()
            try session.setCategory(.playAndRecord, mode: .spokenAudio, options: [.defaultToSpeaker, .allowBluetoothA2DP, .mixWithOthers])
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
