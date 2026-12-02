import React, { useCallback, useEffect, useState } from "react";
import { Capacitor } from "@capacitor/core";
import { Check, ExternalLink, RotateCw, ShieldCheck, Sparkles, X } from "lucide-react";
import { SheetPortal } from "./SheetPortal";
import {
  getPlanPeriodSuffix,
  openAppleSubscriptionManagement,
  revenueCatService,
  UPWORD_PLANS,
} from "../lib/revenueCatService";
import {
  UPWORD_APPLE_EULA_URL,
  UPWORD_PRIVACY_URL,
  UPWORD_TERMS_URL,
} from "../lib/supabase";
import type { DailyQuotaStatus, QuotaLockReason } from "../lib/tierAccess";
import type { SubscriptionPlanOption } from "../types";

interface PaywallSheetModalProps {
  isOpen: boolean;
  targetModule?: string;
  userId?: string | null;
  currentTier?: string;
  quotaStatus?: DailyQuotaStatus;
  quotaReason?: QuotaLockReason | null;
  onClose: () => void;
  onPurchaseCompleted: (tier: string, isPremium: boolean, expiryDate: string | null) => void;
  onOpenAuth?: () => void;
}

interface PlanComparisonRow {
  feature: string;
  starter: string;
  pro: string;
  freeForever?: boolean;
}

const COMPARISON_ROWS: PlanComparisonRow[] = [
  { feature: "45 Modul Wajib & 6 Jalur Spesialisasi & Ujian", starter: "Terbuka", pro: "Terbuka", freeForever: true },
  { feature: "Latihan Harian & Exercises", starter: "3x / hari", pro: "Tanpa Batas" },
  { feature: "Assessment IELTS & TOEFL", starter: "1x / hari", pro: "Tanpa Batas" },
  { feature: "Vocabulary & Phonetics", starter: "100% Gratis", pro: "100% Gratis", freeForever: true },
  { feature: "Writing Pad & Mistake Review", starter: "100% Gratis", pro: "100% Gratis", freeForever: true },
  { feature: "Diagnostik CEFR & Sprint", starter: "100% Gratis", pro: "100% Gratis", freeForever: true },
  { feature: "Sinkronisasi iPad & Web", starter: "Aktif", pro: "Prioritas Penuh" },
];

function getPlanValueHint(planId: SubscriptionPlanOption["id"]): { badge: string; hint: string } {
  if (planId === "upword_pro_yearly") {
    return { badge: "Paling Hemat · Hemat 57%", hint: "Ditagih tahunan · akses penuh 12 bulan" };
  }
  if (planId === "upword_pro_monthly") {
    return { badge: "Populer Persiapan Ujian", hint: "Fleksibel bulanan · batal kapan saja di App Store" };
  }
  return { badge: "Sekali Bayar", hint: "Bayar sekali untuk akses penuh selamanya" };
}

export const PaywallSheetModal: React.FC<PaywallSheetModalProps> = ({
  isOpen,
  targetModule,
  userId,
  quotaStatus,
  quotaReason,
  onClose,
  onPurchaseCompleted,
  onOpenAuth,
}) => {
  const [selectedPlan, setSelectedPlan] =
    useState<SubscriptionPlanOption["id"]>("upword_pro_yearly");
  const [livePrices, setLivePrices] = useState<Record<string, string>>({});
  const [loadingPrices, setLoadingPrices] = useState(false);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loadStorePrices = useCallback(async () => {
    setLoadingPrices(true);
    try {
      const prices = await revenueCatService.getRupiahPrices();
      setLivePrices(prices);
    } finally {
      setLoadingPrices(false);
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    setFeedback(null);
    setErrorMsg(null);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !loading) onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, loading, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    setLivePrices({});
    void loadStorePrices();
  }, [isOpen, loadStorePrices]);

  if (!isOpen) return null;

  const isGuest = !userId || userId === "guest";
  const isNative = Capacitor.isNativePlatform();
  const isLimitTriggered =
    quotaReason === "starter_exercise_limit" ||
    quotaReason === "starter_assessment_limit" ||
    quotaReason === "guest_exercise_limit" ||
    quotaReason === "guest_assessment";

  const handlePurchase = async () => {
    setErrorMsg(null);
    setFeedback(null);
    setLoading(true);
    try {
      const res = await revenueCatService.purchasePlan(selectedPlan, userId);
      if (res.cancelled) return;
      if (res.success && res.isPro) {
        onPurchaseCompleted(res.tier, true, res.expiryDate);
        setFeedback("Upword Pro aktif. Seluruh latihan & simulasi IELTS/TOEFL kini tanpa batas.");
      } else {
        setErrorMsg(res.error || "Pembelian belum dapat diproses pada perangkat ini.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleRestore = async () => {
    setErrorMsg(null);
    setFeedback(null);
    setLoading(true);
    try {
      const res = await revenueCatService.restorePurchases(userId);
      if (res.success && res.isPro) {
        onPurchaseCompleted(res.tier, true, res.expiryDate);
        setFeedback("Langganan berhasil dipulihkan dari Apple ID Anda.");
      } else if (res.success) {
        setFeedback("Tidak ditemukan langganan aktif pada Apple ID ini.");
      } else {
        setErrorMsg(res.error || "Gagal memulihkan pembelian.");
      }
    } finally {
      setLoading(false);
    }
  };

  const selectedStorePriceMissing = isNative && !livePrices[selectedPlan];

  return (
    <SheetPortal>
      <div
        className="subs-popup-backdrop"
        onClick={() => !loading && onClose()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="paywall-sheet-title"
      >
      <div className="subs-popup-card" onClick={(e) => e.stopPropagation()}>
        <div className="between" style={{ alignItems: "flex-start", gap: 12, marginBottom: 14 }}>
          <div>
            <span className="subs-eyebrow">
              <Sparkles style={{ width: 12, height: 12 }} />
              <span>Upword Pro · Akses Tanpa Batas</span>
            </span>
            <h2
              id="paywall-sheet-title"
              style={{ fontSize: 22, fontWeight: 650, letterSpacing: "-0.025em", margin: "8px 0 0", lineHeight: 1.15 }}
            >
              Kuasai Bahasa Inggris Tanpa Batas Harian
            </h2>
          </div>
          <button
            type="button"
            className="sf round"
            onClick={onClose}
            disabled={loading}
            aria-label="Tutup penawaran paket"
            style={{ flex: "none" }}
          >
            <X className="i" />
          </button>
        </div>

        <div className={`subs-banner${isLimitTriggered ? " is-limit" : ""}`}>
          {quotaReason === "guest_assessment" || quotaReason === "guest_exercise_limit" ? (
            <>
              <strong style={{ fontSize: 13 }}>
                {quotaReason === "guest_assessment"
                  ? `${targetModule || "Simulasi IELTS/TOEFL"} membutuhkan akun gratis atau Pro`
                  : "Kuota Mode Tamu Hari Ini Selesai (1/1 Latihan)"}
              </strong>
              <span className="mut" style={{ fontSize: 12.5, lineHeight: 1.45 }}>
                Daftar akun gratis sekarang untuk langsung membuka{" "}
                <b>3 Latihan + 1 Simulasi setiap hari</b>, atau aktifkan Pro untuk akses tanpa batas.
              </span>
            </>
          ) : quotaReason === "starter_exercise_limit" || quotaReason === "starter_assessment_limit" ? (
            <>
              <strong style={{ fontSize: 13 }}>
                {quotaReason === "starter_assessment_limit"
                  ? "Kuota Gratis Hari Ini Tercapai (1/1 Simulasi)"
                  : "Kuota Gratis Hari Ini Tercapai (3/3 Latihan)"}
              </strong>
              <span className="mut" style={{ fontSize: 12.5, lineHeight: 1.45 }}>
                Kuota gratis terisi otomatis pukul <b>00.00 WIB</b>. Ingin lanjut{" "}
                {targetModule ? <b>{targetModule}</b> : "latihan"} tanpa batas? Aktifkan Upword Pro.
              </span>
            </>
          ) : (
            <>
              <strong style={{ fontSize: 13 }}>
                {quotaStatus?.isPro
                  ? "Status Anda: Upword Pro Aktif (Tanpa Batas)"
                  : isGuest
                    ? `Sisa Kuota Tamu Hari Ini: ${quotaStatus?.exerciseRemaining ?? 1}/1 Latihan`
                    : `Sisa Kuota Gratis Hari Ini: ${quotaStatus?.exerciseRemaining ?? 3}/3 Latihan · ${quotaStatus?.assessmentRemaining ?? 1}/1 Simulasi`}
              </strong>
              <span className="mut" style={{ fontSize: 12, lineHeight: 1.4 }}>
                45 Modul Wajib Roadmap, 6 Jalur Spesialisasi &amp; Ujian, Vocabulary, Writing Pad, Phonetics IPA, &amp; Mistake Review tetap 100% gratis.
              </span>
            </>
          )}
        </div>

        <div className="subs-table-wrap" aria-label="Perbandingan paket Starter Gratis dan Upword Pro">
          <div className="subs-table-head">
            <span>Akses Fitur</span>
            <span>Gratis</span>
            <span>Upword Pro</span>
          </div>
          {COMPARISON_ROWS.map((row) => (
            <div className="subs-table-row" key={row.feature}>
              <span>{row.feature}</span>
              <span className={row.freeForever ? "subs-cell-free-gift" : "subs-cell-val"}>{row.starter}</span>
              <span className={row.freeForever ? "subs-cell-free-gift" : "subs-cell-pro"}>{row.pro}</span>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 9, marginBottom: 14 }}>
          {UPWORD_PLANS.map((plan) => {
            const active = selectedPlan === plan.id;
            const displayPrice = isNative ? livePrices[plan.id] : plan.priceFallback;
            const periodSuffix = getPlanPeriodSuffix(plan.id);
            const valueHint = getPlanValueHint(plan.id);
            return (
              <button
                key={plan.id}
                type="button"
                onClick={() => setSelectedPlan(plan.id)}
                aria-pressed={active}
                className={active ? "sol c-mauve" : "sol sf"}
                style={{ padding: "13px 15px", borderRadius: 20, textAlign: "left" }}
              >
                <div className="between" style={{ alignItems: "center", gap: 10 }}>
                  <div style={{ minWidth: 0 }}>
                    <span className="subs-plan-badge">{valueHint.badge}</span>
                    <div className="row" style={{ gap: 6, alignItems: "center" }}>
                      <b style={{ fontSize: 15.5, fontWeight: 650 }}>{plan.title}</b>
                      {active && <Check style={{ width: 14, height: 14 }} />}
                    </div>
                    <small className="mut" style={{ fontSize: 11.5, display: "block", marginTop: 2 }}>
                      {valueHint.hint}
                    </small>
                  </div>
                  <span
                    className={displayPrice ? undefined : "mut"}
                    style={{ fontSize: displayPrice ? 14.5 : 12, fontWeight: 650, whiteSpace: "nowrap", flex: "none" }}
                  >
                    {displayPrice ? `${displayPrice} ${periodSuffix}` : "Cek harga"}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {errorMsg && (
          <div className="c-crimson" style={{ borderRadius: 16, padding: "10px 14px", fontSize: 13, marginBottom: 10 }}>
            {errorMsg}
          </div>
        )}

        {feedback && (
          <div className="c-dune" style={{ borderRadius: 16, padding: "10px 14px", fontSize: 13, marginBottom: 10 }}>
            {feedback}
          </div>
        )}

        {selectedStorePriceMissing ? (
          <button
            type="button"
            className="cta"
            style={{ marginTop: 0 }}
            disabled={loadingPrices}
            onClick={() => void loadStorePrices()}
          >
            {loadingPrices ? "Memuat Harga App Store..." : "Muat Ulang Harga App Store"}
          </button>
        ) : (
          <button type="button" className="cta" style={{ marginTop: 0 }} disabled={loading} onClick={handlePurchase}>
            {loading ? "Memproses StoreKit..." : "Aktifkan Upword Pro"}
          </button>
        )}

        {isGuest && !quotaStatus?.isPro && onOpenAuth && (
          <button type="button" className="cta-soft" style={{ marginTop: 8 }} onClick={onOpenAuth}>
            Daftar / Masuk Gratis (Buka 3 Latihan + 1 Simulasi/Hari)
          </button>
        )}

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 10,
            marginTop: 12,
            fontSize: 12.5,
          }}
        >
          <button
            type="button"
            className="mut"
            style={{ background: "none", border: 0, display: "inline-flex", alignItems: "center", gap: 6, padding: "6px 0" }}
            disabled={loading}
            onClick={handleRestore}
          >
            <RotateCw className="i" style={{ width: 14, height: 14 }} />
            <span>Pulihkan Pembelian</span>
          </button>

          <button
            type="button"
            className="mut"
            style={{ background: "none", border: 0, display: "inline-flex", alignItems: "center", gap: 6, padding: "6px 0" }}
            onClick={openAppleSubscriptionManagement}
          >
            <ExternalLink className="i" style={{ width: 14, height: 14 }} />
            <span>Kelola di App Store</span>
          </button>
        </div>

        <p
          className="mut"
          style={{ fontSize: 11, lineHeight: 1.45, marginTop: 10, display: "flex", gap: 6, alignItems: "flex-start" }}
        >
          <ShieldCheck className="i" style={{ width: 14, height: 14, flex: "none", marginTop: 2 }} />
          <span>
            Pilihan paket meliputi <strong>Upword Pro Bulanan</strong> (1 bulan),{" "}
            <strong>Upword Pro Tahunan</strong> (1 tahun), atau{" "}
            <strong>Upword Pro Selamanya</strong> (sekali bayar). Tagihan dikenakan ke akun Apple ID saat konfirmasi pembelian (StoreKit 2). Langganan diperpanjang otomatis kecuali dibatalkan minimal 24 jam sebelum akhir periode. Lihat{" "}
            <a href={UPWORD_TERMS_URL} target="_blank" rel="noopener noreferrer" style={{ color: "var(--ink)", textDecoration: "underline" }}>
              Ketentuan Layanan (EULA)
            </a>
            ,{" "}
            <a href={UPWORD_APPLE_EULA_URL} target="_blank" rel="noopener noreferrer" style={{ color: "var(--ink)", textDecoration: "underline" }}>
              Apple Standard EULA
            </a>
            , dan{" "}
            <a href={UPWORD_PRIVACY_URL} target="_blank" rel="noopener noreferrer" style={{ color: "var(--ink)", textDecoration: "underline" }}>
              Kebijakan Privasi
            </a>
            .
          </span>
        </p>
      </div>
    </div>
    </SheetPortal>
  );
};
