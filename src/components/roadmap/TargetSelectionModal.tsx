import React, { useEffect } from 'react';
import { X, CheckCircle2, Clock, ArrowRight, Sparkles } from 'lucide-react';
import { ROADMAP_PRESETS } from '@/lib/roadmapEngine';
import { RoadmapTargetId } from '@/types/roadmap';
import { SheetPortal } from '@/components/SheetPortal';
import { clsx } from 'clsx';

interface TargetSelectionModalProps {
  isOpen: boolean;
  currentTargetId: RoadmapTargetId;
  onClose: () => void;
  onSelectTarget: (targetId: RoadmapTargetId) => void;
}

export function TargetSelectionModal({
  isOpen,
  currentTargetId,
  onClose,
  onSelectTarget,
}: TargetSelectionModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <SheetPortal>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="roadmap-target-title"
        className="shade"
        onClick={onClose}
      >
        <div
          className="sheet space-y-5"
          style={{ maxWidth: 640 }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="sheet-handle" aria-hidden="true" />
          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b border-[var(--line)] pb-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent)]" />
                <span className="eyebrow">Personalisasi Kurikulum</span>
              </div>
              <h2
                id="roadmap-target-title"
                className="text-xl sm:text-2xl font-serif font-bold text-[var(--text-primary)]"
              >
                Pilih Target Roadmap Belajar
              </h2>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                Pilih jalur yang paling selaras dengan tujuan belajarmu. Sistem menyusun distribusi
                materi harian secara seimbang (Teori + Lab + Review).
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup modal pilihan target"
              className="sf round shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Presets Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {ROADMAP_PRESETS.map((preset) => {
              const isSelected = preset.id === currentTargetId;

              return (
                <button
                  key={preset.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onSelectTarget(preset.id)}
                  className={clsx(
                    'p-4 rounded-2xl border transition-all text-left flex flex-col justify-between space-y-3 cursor-pointer group',
                    isSelected
                      ? 'border-2 border-[var(--accent)] bg-[var(--ctrl)]'
                      : 'border-[var(--line)] apple-sub-box hover:border-[var(--line-strong)]',
                  )}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10.5px] uppercase font-bold px-2.5 py-1 rounded-full bg-[var(--ctrl)] text-[var(--text-secondary)]">
                        {preset.badge}
                      </span>
                      <span className="flex items-center gap-1 text-[11px] font-semibold text-[var(--text-tertiary)]">
                        <Clock className="w-3.5 h-3.5 text-[var(--text-primary)]" /> {preset.durationDays} Hari
                      </span>
                    </div>

                    <h3 className="text-base font-serif font-bold text-[var(--text-primary)]">
                      {preset.title}
                    </h3>

                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                      {preset.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[var(--line)] flex items-center justify-between text-xs w-full">
                    <span className="text-[11px] text-[var(--text-tertiary)]">
                      ~{preset.estimatedHours} jam total
                    </span>
                    <span className="flex items-center gap-1 font-bold text-[var(--text-primary)]">
                      <span>{isSelected ? 'Jalur Aktif' : 'Pilih Jalur'}</span>
                      {isSelected ? (
                        <CheckCircle2 className="w-4 h-4 text-[var(--ok)]" />
                      ) : (
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      )}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Footer Note */}
          <div className="p-3.5 rounded-2xl apple-sub-box flex items-center gap-2.5 text-xs text-[var(--text-secondary)]">
            <Sparkles className="w-4 h-4 text-[var(--text-primary)] shrink-0" />
            <span>
              Kamu dapat mengganti target kapan saja. Progres modul yang sudah diselesaikan tetap tersimpan aman.
            </span>
          </div>
        </div>
      </div>
    </SheetPortal>
  );
}
