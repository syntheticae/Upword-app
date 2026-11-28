import React, { useEffect, useRef, useState } from "react";
import { Camera, CheckCircle2, ImagePlus, Laptop, QrCode, ShieldCheck, Trash2, X } from "lucide-react";
import { SheetPortal } from "./SheetPortal";
import {
  authorizeWebDashboardSession,
  isWebDashboardQrExpired,
  loadLinkedWebSessions,
  parseWebDashboardQr,
  removeLinkedWebSession,
  type LinkedWebSessionRecord,
  type UpwordWebQrPayload,
} from "../lib/webAuthSync";

interface WebDashboardLinkModalProps {
  open: boolean;
  senderName: string;
  tier: string;
  englishGoal: string;
  onClose: () => void;
}

type ModalStage = "overview" | "scanner" | "confirm" | "authorizing" | "success" | "error";

export const WebDashboardLinkModal: React.FC<WebDashboardLinkModalProps> = ({
  open,
  senderName,
  tier,
  englishGoal,
  onClose,
}) => {
  const [stage, setStage] = useState<ModalStage>("overview");
  const [sessions, setSessions] = useState<LinkedWebSessionRecord[]>(() =>
    loadLinkedWebSessions(),
  );
  const [scannedPayload, setScannedPayload] = useState<UpwordWebQrPayload | null>(null);
  const [errorText, setErrorText] = useState("");
  const [manualText, setManualText] = useState("");
  const [connectedBrowser, setConnectedBrowser] = useState("Upword Web Workstation");

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  };

  useEffect(() => {
    if (!open) {
      stopCamera();
      setStage("overview");
      setErrorText("");
      setScannedPayload(null);
    } else {
      setSessions(loadLinkedWebSessions());
    }
  }, [open]);

  const handleDecodedText = (raw: string) => {
    const parsed = parseWebDashboardQr(raw);
    if (!parsed) {
      setErrorText("Kode QR ini bukan kode masuk Upword Web Workstation yang valid.");
      setStage("error");
      return;
    }
    if (isWebDashboardQrExpired(parsed)) {
      setErrorText("Kode QR sudah kedaluwarsa. Klik Muat Ulang di layar browser lalu pindai ulang.");
      setStage("error");
      return;
    }
    stopCamera();
    setScannedPayload(parsed);
    setStage("confirm");
  };

  useEffect(() => {
    if (!open || stage !== "scanner") {
      stopCamera();
      return;
    }

    let active = true;
    let intervalId: number | undefined;

    const startScanner = async () => {
      try {
        const [{ default: jsQR }, stream] = await Promise.all([
          import("jsqr"),
          navigator.mediaDevices.getUserMedia({
            video: { facingMode: "environment" },
            audio: false,
          }),
        ]);
        if (!active) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
        }

        intervalId = window.setInterval(() => {
          const video = videoRef.current;
          const canvas = canvasRef.current;
          if (!video || !canvas || video.readyState < 2 || video.videoWidth === 0) return;
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
          const ctx = canvas.getContext("2d", { willReadFrequently: true });
          if (!ctx) return;
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const code = jsQR(imageData.data, imageData.width, imageData.height, {
            inversionAttempts: "dontInvert",
          });
          if (code?.data) {
            handleDecodedText(code.data);
          }
        }, 220);
      } catch {
        if (!active) return;
        setErrorText(
          "Kamera tidak dapat dibuka. Anda dapat memilih gambar QR dari galeri atau menempel kode JSON secara manual.",
        );
        setStage("error");
      }
    };

    void startScanner();
    return () => {
      active = false;
      if (intervalId !== undefined) window.clearInterval(intervalId);
      stopCamera();
    };
  }, [open, stage]);

  if (!open) return null;

  const handleImagePick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const [{ default: jsQR }, bitmap] = await Promise.all([
        import("jsqr"),
        createImageBitmap(file),
      ]);
      const canvas = document.createElement("canvas");
      canvas.width = bitmap.width;
      canvas.height = bitmap.height;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas unavailable");
      ctx.drawImage(bitmap, 0, 0);
      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const decoded = jsQR(imgData.data, imgData.width, imgData.height);
      if (!decoded?.data) {
        setErrorText("Kode QR tidak terdeteksi pada gambar yang dipilih.");
        setStage("error");
        return;
      }
      handleDecodedText(decoded.data);
    } catch {
      setErrorText("Gagal membaca file gambar QR.");
      setStage("error");
    }
  };

  const handleConfirmAuthorize = async () => {
    if (!scannedPayload) return;
    setStage("authorizing");
    setErrorText("");
    try {
      const record = await authorizeWebDashboardSession(scannedPayload, {
        senderName,
        tier,
        englishGoal,
      });
      setSessions(loadLinkedWebSessions());
      setConnectedBrowser(record.origin || "Upword Web Workstation");
      setStage("success");
    } catch (err: unknown) {
      setErrorText(err instanceof Error ? err.message : "Gagal menautkan Upword Web.");
      setStage("error");
    }
  };

  return (
    <SheetPortal>
      <div className="shade" role="dialog" aria-modal="true" aria-label="Tautkan Upword Web">
        <div className="sheet">
          <div className="sheet-handle" aria-hidden="true" />
          <div className="between" style={{ alignItems: "center", marginBottom: 14 }}>
            <div>
              <h2 style={{ margin: 0, fontSize: 19, fontWeight: 600 }}>Tautkan Upword Web</h2>
              <p className="mut" style={{ margin: "2px 0 0", fontSize: 12.5 }}>
                Masuk instan ke Web Workstation lewat kode QR terenkripsi AES-GCM
              </p>
            </div>
            <button type="button" className="sf round" onClick={onClose} aria-label="Tutup">
              <X className="i" />
            </button>
          </div>

          {stage === "overview" && (
            <div style={{ display: "grid", gap: 12 }}>
              <div className="sol c-mauve" style={{ borderRadius: 22, padding: 16 }}>
                <div className="row" style={{ gap: 10 }}>
                  <QrCode className="i" />
                  <div>
                    <strong style={{ display: "block", fontSize: 15 }}>QR Continuity Terenkripsi</strong>
                    <small className="mut" style={{ fontSize: 12 }}>
                      Buka <b>/login</b> di browser desktop Anda lalu pindai QR yang muncul.
                    </small>
                  </div>
                </div>
              </div>

              <button type="button" className="cta" style={{ marginTop: 0 }} onClick={() => setStage("scanner")}>
                <Camera className="i" />
                <span>Pindai Kode QR Sekarang</span>
              </button>

              <button
                type="button"
                className="cta-soft"
                onClick={() => fileInputRef.current?.click()}
              >
                <ImagePlus className="i" />
                <span>Pilih Gambar QR dari Galeri</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                style={{ display: "none" }}
                onChange={handleImagePick}
              />

              {sessions.length > 0 && (
                <div className="sf list" style={{ marginTop: 4 }}>
                  {sessions.map((s) => (
                    <div key={s.sessionId} className="it">
                      <Laptop className="i" />
                      <div style={{ minWidth: 0, flex: 1 }}>
                        <b>{s.browserLabel}</b>
                        <small>{s.origin}</small>
                      </div>
                      <button
                        type="button"
                        className="sf round"
                        style={{ width: 34, height: 34 }}
                        aria-label="Hapus sesi web"
                        onClick={() => setSessions(removeLinkedWebSession(s.sessionId))}
                      >
                        <Trash2 className="i" style={{ width: 14, height: 14 }} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {stage === "scanner" && (
            <div style={{ display: "grid", gap: 12 }}>
              <div style={{ position: "relative", borderRadius: 20, overflow: "hidden", background: "#000", aspectRatio: "1 / 1" }}>
                <video ref={videoRef} playsInline muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <canvas ref={canvasRef} style={{ display: "none" }} />
              </div>

              <div className="sf" style={{ borderRadius: 18, padding: 12, display: "grid", gap: 8 }}>
                <label className="mut" style={{ fontSize: 12, fontWeight: 600 }}>
                  Atau tempel payload QR JSON:
                </label>
                <div style={{ display: "flex", gap: 8 }}>
                  <input
                    type="text"
                    className="field-input"
                    value={manualText}
                    onChange={(e) => setManualText(e.target.value)}
                    placeholder='{"app":"upword",...}'
                  />
                  <button
                    type="button"
                    className="cta-soft"
                    style={{ width: "auto", padding: "0 14px" }}
                    onClick={() => handleDecodedText(manualText)}
                  >
                    Cek
                  </button>
                </div>
              </div>

              <button type="button" className="cta-soft" onClick={() => setStage("overview")}>
                Batal
              </button>
            </div>
          )}

          {stage === "confirm" && scannedPayload && (
            <div style={{ display: "grid", gap: 12 }}>
              <div className="sf" style={{ borderRadius: 22, padding: 16 }}>
                <div className="row" style={{ gap: 10 }}>
                  <ShieldCheck className="i" />
                  <div>
                    <b style={{ display: "block", fontSize: 15 }}>Konfirmasi Masuk Browser</b>
                    <small className="mut">{scannedPayload.origin}</small>
                  </div>
                </div>
              </div>
              <button type="button" className="cta" style={{ marginTop: 0 }} onClick={handleConfirmAuthorize}>
                Setujui &amp; Masuk di Browser
              </button>
              <button type="button" className="cta-soft" onClick={() => setStage("overview")}>
                Batal
              </button>
            </div>
          )}

          {stage === "authorizing" && (
            <div style={{ padding: 28, textAlign: "center" }}>
              <p className="mut">Mengenkripsi &amp; mengirim sesi ke Upword Web...</p>
            </div>
          )}

          {stage === "success" && (
            <div style={{ display: "grid", gap: 12, textAlign: "center", padding: "12px 0" }}>
              <CheckCircle2 className="i" style={{ width: 40, height: 40, margin: "0 auto", color: "var(--ok)" }} />
              <b style={{ fontSize: 17 }}>Berhasil Terhubung!</b>
              <p className="mut" style={{ margin: 0, fontSize: 13 }}>
                Sesi aktif dikirim ke {connectedBrowser}.
              </p>
              <button type="button" className="cta" style={{ marginTop: 6 }} onClick={onClose}>
                Selesai
              </button>
            </div>
          )}

          {stage === "error" && (
            <div style={{ display: "grid", gap: 12 }}>
              <div className="c-crimson" style={{ borderRadius: 18, padding: 14, fontSize: 13 }}>
                {errorText}
              </div>
              <button type="button" className="cta-soft" onClick={() => setStage("overview")}>
                Kembali
              </button>
            </div>
          )}
        </div>
      </div>
    </SheetPortal>
  );
};
