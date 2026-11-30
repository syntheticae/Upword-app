import { Capacitor } from "@capacitor/core";
import {
  LOG_LEVEL,
  Purchases,
  type CustomerInfo,
  type PurchasesOffering,
  type PurchasesPackage,
} from "@revenuecat/purchases-capacitor";
import { supabase } from "./supabase";
import type { SubscriptionPlanOption } from "../types";

export const REVENUECAT_ENTITLEMENT_ID = "upword_pro";

export const UPWORD_PLANS: SubscriptionPlanOption[] = [
  {
    id: "upword_pro_monthly",
    title: "Pro Bulanan",
    subtitle: "Perpanjangan bulanan",
    priceFallback: "Rp49.000",
    mappedTier: "Pro",
    isLifetime: false,
  },
  {
    id: "upword_pro_yearly",
    title: "Pro Tahunan",
    subtitle: "Perpanjangan tahunan",
    priceFallback: "Rp249.000",
    mappedTier: "Pro",
    isLifetime: false,
  },
  {
    id: "upword_pro_lifetime",
    title: "Pro Selamanya",
    subtitle: "Sekali bayar",
    priceFallback: "Rp499.000",
    mappedTier: "Pro",
    isLifetime: true,
  },
];

export function getPlanPeriodSuffix(planId: SubscriptionPlanOption["id"]): string {
  if (planId === "upword_pro_monthly") return "/ bulan";
  if (planId === "upword_pro_yearly") return "/ tahun";
  return "sekali bayar";
}

export function formatStoreProductPrice(product: {
  currencyCode?: string;
  price?: number;
  priceString?: string;
}): string {
  if (
    product.currencyCode === "IDR" &&
    typeof product.price === "number" &&
    Number.isFinite(product.price)
  ) {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(product.price);
  }
  return product.priceString?.trim() || "";
}

export interface IapPurchaseResult {
  success: boolean;
  cancelled?: boolean;
  isPro: boolean;
  tier: string;
  expiryDate: string | null;
  error?: string;
}

class RevenueCatService {
  private isConfigured = false;
  private currentUserId: string | null = null;

  public async initialize(userId?: string | null): Promise<boolean> {
    const cleanUserId = userId && userId !== "guest" ? userId : null;
    if (this.isConfigured && this.currentUserId === cleanUserId) {
      return true;
    }

    const platform = Capacitor.getPlatform();
    const isNative = platform === "ios" || platform === "android";
    const apiKey = (import.meta.env.VITE_REVENUECAT_APPLE_KEY as string | undefined) || "";

    if (!isNative) {
      this.isConfigured = true;
      this.currentUserId = cleanUserId;
      return true;
    }

    if (!apiKey.trim()) {
      console.warn("[RevenueCat] VITE_REVENUECAT_APPLE_KEY belum dikonfigurasi.");
      this.isConfigured = false;
      return false;
    }

    try {
      let alreadyConfigured = false;
      try {
        const res = await Purchases.isConfigured();
        alreadyConfigured = Boolean(res?.isConfigured);
      } catch {
        alreadyConfigured = false;
      }

      if (alreadyConfigured) {
        if (cleanUserId && this.currentUserId !== cleanUserId) {
          await Purchases.logIn({ appUserID: cleanUserId });
        } else if (!cleanUserId && this.currentUserId) {
          await Purchases.logOut();
        }
        this.isConfigured = true;
        this.currentUserId = cleanUserId;
        return true;
      }

      try {
        await Purchases.setLogLevel({
          level: import.meta.env.DEV ? LOG_LEVEL.DEBUG : LOG_LEVEL.WARN,
        });
      } catch {
        // ignore
      }

      await Purchases.configure({
        apiKey: apiKey.trim(),
        appUserID: cleanUserId || undefined,
      });

      this.isConfigured = true;
      this.currentUserId = cleanUserId;
      return true;
    } catch (err) {
      console.warn("[RevenueCat] Gagal inisialisasi:", err);
      this.isConfigured = false;
      return false;
    }
  }

  public isEntitlementActive(customerInfo: CustomerInfo): {
    isActive: boolean;
    expiryDate: string | null;
  } {
    const ent = customerInfo.entitlements?.active?.[REVENUECAT_ENTITLEMENT_ID];
    if (ent && ent.isActive !== false) {
      if (!ent.expirationDate) {
        return { isActive: true, expiryDate: null };
      }
      const ms = new Date(ent.expirationDate).getTime();
      if (!Number.isNaN(ms) && ms > Date.now()) {
        return { isActive: true, expiryDate: ent.expirationDate };
      }
    }

    const activeSubs = customerInfo.activeSubscriptions || [];
    if (activeSubs.length > 0) {
      return { isActive: true, expiryDate: null };
    }
    return { isActive: false, expiryDate: null };
  }

  public async getRupiahPrices(): Promise<Record<string, string>> {
    if (!Capacitor.isNativePlatform()) return {};
    if (!this.isConfigured && !(await this.initialize(this.currentUserId))) return {};

    const mapped: Record<string, string> = {};
    try {
      const offering = await this.getOffering();
      for (const pkg of offering?.availablePackages || []) {
        const id = pkg.product?.identifier;
        const formatted = pkg.product ? formatStoreProductPrice(pkg.product) : "";
        if (id && formatted) mapped[id] = formatted;
      }
    } catch {
      // ignore
    }

    try {
      const { products } = await Purchases.getProducts({
        productIdentifiers: UPWORD_PLANS.map((plan) => plan.id),
      });
      for (const product of products || []) {
        if (!mapped[product.identifier]) {
          const formatted = formatStoreProductPrice(product);
          if (formatted) mapped[product.identifier] = formatted;
        }
      }
    } catch {
      // ignore
    }

    return mapped;
  }

  private async getOffering(): Promise<PurchasesOffering | null> {
    if (!Capacitor.isNativePlatform()) return null;
    if (!this.isConfigured) {
      const ok = await this.initialize(this.currentUserId);
      if (!ok) return null;
    }
    try {
      const offerings = await Purchases.getOfferings();
      return offerings.current || null;
    } catch {
      return null;
    }
  }

  private resolvePackage(
    offering: PurchasesOffering | null,
    planId: SubscriptionPlanOption["id"],
  ): PurchasesPackage | null {
    if (!offering) return null;
    if (planId === "upword_pro_yearly" && offering.annual) return offering.annual;
    if (planId === "upword_pro_monthly" && offering.monthly) return offering.monthly;
    if (planId === "upword_pro_lifetime" && offering.lifetime) return offering.lifetime;

    const list = offering.availablePackages || [];
    return (
      list.find(
        (p) =>
          p.product?.identifier === planId ||
          p.identifier === planId ||
          (planId === "upword_pro_yearly" && p.packageType === "ANNUAL") ||
          (planId === "upword_pro_monthly" && p.packageType === "MONTHLY") ||
          (planId === "upword_pro_lifetime" && p.packageType === "LIFETIME"),
      ) || null
    );
  }

  public async syncSupabaseProfileTier(
    userId: string | null | undefined,
    _tier: string,
    _isPremium: boolean,
    _expiryDate: string | null,
  ): Promise<void> {
    if (!userId || userId === "guest") return;
    try {
      // Server-verified sync via Edge Function (profiles entitlement columns are protected by trg_protect_profile_entitlements)
      await supabase.functions.invoke("sync-entitlement", {
        body: { source: "ios_storekit" },
      });
    } catch {
      // Non-fatal; RevenueCat webhook remains the authoritative background sync path
    }
  }

  public async purchasePlan(
    planId: SubscriptionPlanOption["id"],
    userId?: string | null,
  ): Promise<IapPurchaseResult> {
    if (!Capacitor.isNativePlatform()) {
      return {
        success: false,
        isPro: false,
        tier: "Starter",
        expiryDate: null,
        error: "Pembelian In-App Purchase hanya tersedia di aplikasi iOS App Store.",
      };
    }

    const ok = await this.initialize(userId);
    if (!ok) {
      return {
        success: false,
        isPro: false,
        tier: "Starter",
        expiryDate: null,
        error: "StoreKit belum siap di perangkat ini. Coba lagi sebentar lagi.",
      };
    }

    try {
      const offering = await this.getOffering();
      const pkg = this.resolvePackage(offering, planId);
      let customerInfo: CustomerInfo | undefined;

      if (pkg) {
        const res = await Purchases.purchasePackage({ aPackage: pkg });
        customerInfo = res.customerInfo;
      } else {
        const { products } = await Purchases.getProducts({ productIdentifiers: [planId] });
        if (!products || products.length === 0) {
          throw new Error("Produk App Store belum tersedia untuk paket ini.");
        }
        const res = await Purchases.purchaseStoreProduct({ product: products[0] });
        customerInfo = res.customerInfo;
      }

      const status = this.isEntitlementActive(customerInfo);
      if (status.isActive) {
        await this.syncSupabaseProfileTier(userId, "Pro", true, status.expiryDate);
        return {
          success: true,
          isPro: true,
          tier: "Pro",
          expiryDate: status.expiryDate,
        };
      }

      return {
        success: false,
        isPro: false,
        tier: "Starter",
        expiryDate: null,
        error: "Status langganan belum aktif.",
      };
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message.toLowerCase() : "";
      const code = (err as { code?: number | string })?.code;
      if (msg.includes("cancel") || code === 1 || code === "1") {
        return {
          success: false,
          cancelled: true,
          isPro: false,
          tier: "Starter",
          expiryDate: null,
        };
      }
      return {
        success: false,
        isPro: false,
        tier: "Starter",
        expiryDate: null,
        error: err instanceof Error ? err.message : "Pembelian gagal diproses.",
      };
    }
  }

  public async restorePurchases(userId?: string | null): Promise<IapPurchaseResult> {
    if (!Capacitor.isNativePlatform()) {
      return {
        success: false,
        isPro: false,
        tier: "Starter",
        expiryDate: null,
        error: "Pemulihan pembelian hanya tersedia di perangkat iOS.",
      };
    }

    const ok = await this.initialize(userId);
    if (!ok) {
      return {
        success: false,
        isPro: false,
        tier: "Starter",
        expiryDate: null,
        error: "Layanan App Store belum terhubung.",
      };
    }

    try {
      const { customerInfo } = await Purchases.restorePurchases();
      const status = this.isEntitlementActive(customerInfo);
      if (status.isActive) {
        await this.syncSupabaseProfileTier(userId, "Pro", true, status.expiryDate);
      }
      return {
        success: true,
        isPro: status.isActive,
        tier: status.isActive ? "Pro" : "Starter",
        expiryDate: status.expiryDate,
      };
    } catch (err: unknown) {
      return {
        success: false,
        isPro: false,
        tier: "Starter",
        expiryDate: null,
        error: err instanceof Error ? err.message : "Gagal memulihkan pembelian.",
      };
    }
  }

  public async checkActiveProStatus(): Promise<{
    isPro: boolean;
    expiryDate: string | null;
  }> {
    if (!Capacitor.isNativePlatform()) return { isPro: false, expiryDate: null };
    if (!this.isConfigured) return { isPro: false, expiryDate: null };
    try {
      const { customerInfo } = await Purchases.getCustomerInfo();
      const status = this.isEntitlementActive(customerInfo);
      return { isPro: status.isActive, expiryDate: status.expiryDate };
    } catch {
      return { isPro: false, expiryDate: null };
    }
  }

  public async logOut(): Promise<void> {
    if (!Capacitor.isNativePlatform() || !this.isConfigured) {
      this.currentUserId = null;
      return;
    }
    try {
      await Purchases.logOut();
    } catch {
      // ignore
    } finally {
      this.currentUserId = null;
    }
  }
}

export const revenueCatService = new RevenueCatService();

export function openAppleSubscriptionManagement(): void {
  if (typeof window === "undefined") return;
  window.open("https://apps.apple.com/account/subscriptions", "_blank", "noopener,noreferrer");
}
