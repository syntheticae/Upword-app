import React, { useState, useRef, useEffect } from "react";
import { Mic, Square, RotateCcw, CheckCircle2 } from "lucide-react";
import { ShadowingExercise } from "@/types/exercise";
import { BrowserAudioRecorder } from "@/services/audio-recorder";
import { renderInlineMarkdown } from "@/components/ui/RichMarkdown";
import { clsx } from "clsx";

interface Props {
  exercise: ShadowingExercise;
  onCompleted?: () => void;
}

export function ShadowingPlayer({ exercise, onCompleted }: Props) {
  const [isRecording, setIsRecording] = useState(false);
  const [userAudioUrl, setUserAudioUrl] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);

  const recorderRef = useRef<BrowserAudioRecorder | null>(null);

  useEffect(() => {
    recorderRef.current = new BrowserAudioRecorder();
    return () => {
      recorderRef.current?.cleanup();
    };
  }, []);

  useEffect(() => {
    recorderRef.current?.cleanup();
    setIsRecording(false);
    setUserAudioUrl(null);
    setCompleted(false);
    setMicError(null);
  }, [exercise.id]);

  const handleToggleRecord = async () => {
    if (!recorderRef.current) return;

    if (isRecording) {
      const url = await recorderRef.current.stopRecording();
      setIsRecording(false);
      if (url) {
        setUserAudioUrl(url);
        setCompleted(true);
        if (onCompleted) onCompleted();
      }
    } else {
      setMicError(null);
      const started = await recorderRef.current.startRecording();
      if (started) {
        setIsRecording(true);
        setUserAudioUrl(null);
      } else {
        setMicError("Izin mikrofon diperlukan untuk merekam latihan pelafalan di perangkat ini.");
      }
    }
  };

  const handleClearRecording = () => {
    recorderRef.current?.revokeAudioUrl();
    setUserAudioUrl(null);
  };

  const handleMarkReadAloud = () => {
    setCompleted(true);
    onCompleted?.();
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="eyebrow">Latihan Pelafalan · {exercise.points} Poin</span>
      </div>

      <p className="text-sm text-[var(--mut)] leading-relaxed m-0">
        {renderInlineMarkdown(exercise.instruction)}
      </p>

      {/* Target Reading Text & IPA */}
      <div className="p-5 rounded-3xl apple-sub-box border border-[var(--line)] space-y-3">
        <p className="text-lg font-bold text-[var(--ink)] leading-relaxed m-0">
          &ldquo;{exercise.textToShadow}&rdquo;
        </p>

        {exercise.ipaPhonetic && (
          <div className="text-xs text-[var(--ink)] bg-[var(--ctrl)] border border-[var(--line)] px-3 py-1.5 rounded-xl inline-block font-semibold">
            IPA: {exercise.ipaPhonetic}
          </div>
        )}

        {exercise.translation && (
          <p className="text-xs text-[var(--mut)] border-t border-[var(--line)] pt-2.5 m-0">
            Arti: {renderInlineMarkdown(exercise.translation)}
          </p>
        )}
      </div>

      {/* Intonation Guide */}
      {exercise.keyIntonationPoints && exercise.keyIntonationPoints.length > 0 && (
        <div className="p-4 rounded-2xl apple-sub-box space-y-2.5">
          <span className="eyebrow block">Fokus Ritme &amp; Intonasi</span>
          <ul className="space-y-1.5 text-xs text-[var(--ink)] m-0 p-0 list-none">
            {exercise.keyIntonationPoints.map((point, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--mut)] mt-1.5 shrink-0" />
                <span>{renderInlineMarkdown(point)}</span>
              </li>
            ))}
          </ul>
          {exercise.tips && (
            <p className="text-xs text-[var(--mut)] pt-2 border-t border-[var(--line)] m-0">
              <strong className="text-[var(--ink)]">Catatan: </strong>
              {renderInlineMarkdown(exercise.tips)}
            </p>
          )}
        </div>
      )}

      {/* Optional Self-Recording + Manual Complete */}
      <div className="p-4 rounded-2xl apple-card space-y-3">
        {micError && (
          <div className="p-3 rounded-xl bg-[var(--ao-error-bg)] border border-[var(--ao-error-border)] text-xs text-[var(--ink)] flex items-center justify-between gap-2">
            <span>{micError}</span>
            <button
              type="button"
              onClick={() => setMicError(null)}
              className="text-xs font-bold shrink-0"
            >
              Tutup
            </button>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleToggleRecord}
            className={clsx(
              "px-4 min-h-[44px] rounded-full text-xs font-bold flex items-center gap-2 tactile-btn",
              isRecording
                ? "glass-state-ok ring-2 ring-[var(--accent)]/40"
                : "bg-[var(--cta)] text-[var(--ctat)]",
            )}
          >
            {isRecording ? (
              <>
                <Square className="w-3.5 h-3.5" />
                <span>Stop Rekaman</span>
              </>
            ) : (
              <>
                <Mic className="w-3.5 h-3.5" />
                <span>Rekam Suaramu</span>
              </>
            )}
          </button>

          {!completed && (
            <button
              type="button"
              onClick={handleMarkReadAloud}
              className="px-4 min-h-[44px] rounded-full text-xs font-semibold apple-sub-box text-[var(--ink)]"
            >
              Tandai Sudah Dilafalkan
            </button>
          )}

          {userAudioUrl && (
            <div className="flex items-center gap-2 flex-wrap w-full pt-1">
              <audio
                controls
                src={userAudioUrl}
                aria-label="Hasil rekaman suara Anda"
                className="h-10 rounded-2xl max-w-full"
              />
              <button
                type="button"
                onClick={handleClearRecording}
                aria-label="Hapus rekaman suara dan coba lagi"
                className="min-h-[40px] min-w-[40px] rounded-full apple-sub-box text-[var(--mut)] flex items-center justify-center"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {completed && (
        <div
          role="status"
          aria-live="polite"
          className="p-3.5 rounded-2xl bg-[var(--ctrl)] border border-[var(--line)] flex items-center gap-2 text-[var(--ink)] text-xs font-bold"
        >
          <CheckCircle2 className="w-4 h-4 text-[var(--ok)] shrink-0" />
          <span>Latihan pelafalan selesai.</span>
        </div>
      )}
    </div>
  );
}
