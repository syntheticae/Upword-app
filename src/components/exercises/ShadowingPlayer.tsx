import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Mic, Square, RotateCcw, Sparkles, CheckCircle2 } from 'lucide-react';
import { ShadowingExercise } from '@/types/exercise';
import {
  getPreferredDialect,
  playTextToSpeech,
  setPreferredDialect,
  stopTextToSpeech,
} from '@/services/speech';
import { BrowserAudioRecorder } from '@/services/audio-recorder';
import { clsx } from 'clsx';

interface Props {
  exercise: ShadowingExercise;
  onCompleted?: () => void;
}

export function ShadowingPlayer({ exercise, onCompleted }: Props) {
  const [isPlayingModel, setIsPlayingModel] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(0.9);
  const [dialect, setDialect] = useState<'en-US' | 'en-GB'>(() =>
    exercise.audioVoice === 'en-GB' ? 'en-GB' : getPreferredDialect(),
  );
  const [isRecording, setIsRecording] = useState(false);
  const [userAudioUrl, setUserAudioUrl] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);

  const recorderRef = useRef<BrowserAudioRecorder | null>(null);

  useEffect(() => {
    recorderRef.current = new BrowserAudioRecorder();
    return () => {
      stopTextToSpeech();
      recorderRef.current?.cleanup();
    };
  }, []);

  // Reset playback and microphone recorder cleanly when exercise changes
  useEffect(() => {
    stopTextToSpeech();
    recorderRef.current?.cleanup();
    setIsPlayingModel(false);
    setIsRecording(false);
    setUserAudioUrl(null);
    setCompleted(false);
    setMicError(null);
  }, [exercise.id]);

  const handlePlayModel = () => {
    if (isPlayingModel) {
      stopTextToSpeech();
      setIsPlayingModel(false);
      return;
    }

    setIsPlayingModel(true);
    playTextToSpeech(exercise.textToShadow, {
      lang: dialect,
      rate: playbackSpeed,
      onEnd: () => setIsPlayingModel(false),
      onError: () => setIsPlayingModel(false),
    });
  };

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
        setMicError('Izin mikrofon diperlukan untuk merekam latihan suara di perangkat ini.');
      }
    }
  };

  const handleClearRecording = () => {
    recorderRef.current?.revokeAudioUrl();
    setUserAudioUrl(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs text-[var(--text-tertiary)] uppercase tracking-wider font-bold">
          Speaking &amp; Shadowing Lab · {exercise.points} Pts
        </span>
        <span className="font-mono text-xs text-[var(--text-primary)] bg-[var(--ctrl)] border border-[var(--line)] px-2.5 py-0.5 rounded-full font-semibold">
          Self-Comparison Mode
        </span>
      </div>

      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
        {exercise.instruction}
      </p>

      {/* Target Shadowing Text Box */}
      <div className="p-6 sm:p-8 rounded-3xl apple-sub-box border border-[var(--line)] shadow-xs space-y-4">
        <p className="text-xl sm:text-2xl font-serif text-[var(--text-primary)] leading-relaxed italic font-medium">
          "{exercise.textToShadow}"
        </p>

        {exercise.ipaPhonetic && (
          <div className="font-mono text-xs text-[var(--text-primary)] tracking-wider bg-[var(--ctrl)] border border-[var(--line)] px-3 py-1.5 rounded-xl inline-block font-bold">
            IPA: {exercise.ipaPhonetic}
          </div>
        )}

        {exercise.translation && (
          <p className="text-xs text-[var(--text-secondary)] italic border-t border-[var(--line)] pt-3">
            Arti: {exercise.translation}
          </p>
        )}
      </div>

      {/* Native Audio Model Controls */}
      <div className="p-5 rounded-3xl apple-card space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePlayModel}
              aria-label={isPlayingModel ? 'Jeda audio penutur asli' : 'Putar audio penutur asli'}
              className="w-12 h-12 rounded-full flex items-center justify-center bg-[var(--accent)] text-[var(--accent-ink)] hover:opacity-90 transition-all shadow-xs tactile-btn cursor-pointer"
            >
              {isPlayingModel ? (
                <Pause className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Play className="w-5 h-5 ml-0.5" aria-hidden="true" />
              )}
            </button>
            <div>
              <h4 className="text-sm font-serif font-bold text-[var(--text-primary)]">Native Model Audio</h4>
              <p className="text-xs text-[var(--text-tertiary)]">Dengarkan artikulasi dan ritme penutur asli</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* US / UK Dialect Selector */}
            <div
              className="flex items-center gap-1 apple-sub-box p-1 rounded-2xl border border-[var(--line)]"
              role="group"
              aria-label="Pilihan aksen"
            >
              {(['en-US', 'en-GB'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  aria-pressed={dialect === code}
                  onClick={() => {
                    setDialect(code);
                    setPreferredDialect(code);
                  }}
                  className={clsx(
                    'px-2.5 py-1.5 min-h-[36px] rounded-xl text-xs font-mono transition-colors cursor-pointer',
                    dialect === code
                      ? 'bg-[var(--accent)] text-[var(--accent-ink)] font-bold shadow-xs'
                      : 'text-[var(--text-tertiary)] hover:text-[var(--text-primary)]',
                  )}
                >
                  {code === 'en-US' ? 'US' : 'UK'}
                </button>
              ))}
            </div>

            {/* Speed Selector */}
            <div
              className="flex items-center gap-1 apple-sub-box p-1 rounded-2xl border border-[var(--line)]"
              role="group"
              aria-label="Pilihan kecepatan putar audio"
            >
              {[0.75, 0.9, 1.0].map((rate) => (
                <button
                  key={rate}
                  type="button"
                  aria-pressed={playbackSpeed === rate}
                  onClick={() => setPlaybackSpeed(rate)}
                  className={clsx(
                    'px-2.5 py-1.5 min-h-[36px] rounded-xl text-xs font-mono transition-colors cursor-pointer',
                    playbackSpeed === rate
                      ? 'bg-[var(--accent)] text-[var(--accent-ink)] font-bold shadow-xs'
                      : 'text-[var(--text-tertiary)] hover:text-[var(--text-primary)]',
                  )}
                >
                  {rate}x
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* User Voice Recording Sandbox */}
      <div className="p-5 sm:p-6 rounded-3xl apple-card space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 font-serif font-bold text-sm text-[var(--text-primary)]">
            <Mic className="w-4 h-4 text-[var(--text-primary)]" />
            <span>Rekam &amp; Bandingkan Suaramu</span>
          </div>
          {isRecording && (
            <span className="flex items-center gap-1.5 text-xs font-mono text-rose-600 dark:text-rose-400 animate-pulse font-bold">
              <span className="w-2 h-2 rounded-full bg-rose-600" />
              Merekam...
            </span>
          )}
        </div>

        {micError && (
          <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/35 text-xs font-mono text-rose-700 dark:text-rose-300 flex items-center justify-between gap-2">
            <span>{micError}</span>
            <button
              type="button"
              onClick={() => setMicError(null)}
              className="text-xs font-bold hover:underline shrink-0 cursor-pointer"
            >
              Tutup
            </button>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleToggleRecord}
            className={clsx(
              'px-5 py-2.5 rounded-2xl font-mono text-xs font-bold flex items-center gap-2.5 transition-all shadow-xs tactile-btn cursor-pointer min-h-[44px]',
              isRecording
                ? 'bg-rose-600 hover:bg-rose-700 text-white animate-pulse'
                : 'bg-[var(--accent)] text-[var(--accent-ink)] hover:opacity-90',
            )}
          >
            {isRecording ? (
              <>
                <Square className="w-4 h-4" />
                <span>Stop Rekaman</span>
              </>
            ) : (
              <>
                <Mic className="w-4 h-4" />
                <span>Mulai Rekam Suara</span>
              </>
            )}
          </button>

          {userAudioUrl && (
            <div className="flex items-center gap-2.5 flex-wrap">
              <audio controls src={userAudioUrl} aria-label="Hasil rekaman suara Anda" className="h-10 rounded-2xl max-w-full" />
              <button
                type="button"
                onClick={handleClearRecording}
                className="p-2 rounded-xl apple-sub-box text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center"
                title="Hapus Rekaman & Coba Lagi"
                aria-label="Hapus rekaman suara dan coba lagi"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Intonation Guide & Tips */}
      {exercise.keyIntonationPoints && exercise.keyIntonationPoints.length > 0 && (
        <div className="p-5 rounded-3xl apple-sub-box space-y-3 shadow-2xs">
          <div className="flex items-center gap-2 font-mono text-xs text-[var(--text-primary)] font-bold uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Fokus Ritme &amp; Intonasi:</span>
          </div>
          <ul className="space-y-1.5 text-xs text-[var(--text-primary)]">
            {exercise.keyIntonationPoints.map((point, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-1.5 shrink-0" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          {exercise.tips && (
            <p className="text-xs text-[var(--text-secondary)] pt-2 border-t border-[var(--line)]">
              <strong>Tip Tambahan: </strong> {exercise.tips}
            </p>
          )}
        </div>
      )}

      {completed && (
        <div
          role="status"
          aria-live="polite"
          className="p-4 rounded-2xl bg-[var(--ctrl)] border border-[var(--line)] flex items-center gap-2.5 text-[var(--text-primary)] text-xs font-mono font-bold"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
          <span>Latihan Shadowing Selesai! Kamu telah berhasil membandingkan intonasi suaramu.</span>
        </div>
      )}
    </div>
  );
}
