import { Capacitor, registerPlugin } from "@capacitor/core";
import type { WidgetSnapshot } from "./widgetSnapshot";

export type WidgetRoute = "home" | "learn" | "assessment" | "stats" | "roadmap" | "mistakes" | "sprint";

interface WidgetBridgePlugin {
  setSnapshot(options: { payload?: string }): Promise<void>;
  takeRoute(): Promise<{ route?: WidgetRoute }>;
  requestReview(): Promise<{ requested?: boolean }>;
}

const WidgetBridge = registerPlugin<WidgetBridgePlugin>("UpwordWidgets");
export const hasWidgetBridge = Capacitor.getPlatform() === "ios";

export async function requestNativeAppReview(): Promise<boolean> {
  if (!hasWidgetBridge) return false;
  try {
    const res = await WidgetBridge.requestReview();
    return Boolean(res?.requested);
  } catch {
    return false;
  }
}

export function publishWidgetSnapshot(snapshot: WidgetSnapshot | null): Promise<void> {
  if (!hasWidgetBridge) return Promise.resolve();
  return WidgetBridge.setSnapshot(snapshot ? { payload: JSON.stringify(snapshot) } : {}).catch(
    (error: unknown) => console.warn("[Upword] Widget snapshot update failed", error),
  );
}

export function listenForWidgetRoutes(onRoute: (route: WidgetRoute) => void): () => void {
  if (!hasWidgetBridge) return () => {};
  let active = true;
  const takeRoute = async () => {
    if (!active) return;
    try {
      const { route } = await WidgetBridge.takeRoute();
      if (active && route) onRoute(route);
    } catch (error) {
      if (active) console.warn("[Upword] Widget navigation failed", error);
    }
  };
  window.addEventListener("upwordWidgetRouteQueued", takeRoute);
  document.addEventListener("visibilitychange", takeRoute);
  void Promise.resolve().then(takeRoute);
  return () => {
    active = false;
    window.removeEventListener("upwordWidgetRouteQueued", takeRoute);
    document.removeEventListener("visibilitychange", takeRoute);
  };
}
