import UIKit
import Capacitor
import WebKit

private final class UpwordBridgeViewController: CAPBridgeViewController {
    override func capacitorDidLoad() {
        super.capacitorDidLoad()
        bridge?.registerPluginInstance(UpwordWidgetBridgePlugin())
        webView?.scrollView.bounces = false
        webView?.scrollView.showsVerticalScrollIndicator = false
        webView?.scrollView.showsHorizontalScrollIndicator = false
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
