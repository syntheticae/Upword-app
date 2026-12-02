import { useToastStore, type ToastItem } from "../../stores/useToastStore";
import { CheckCircle2, Info, AlertTriangle, AlertCircle, Bookmark, X } from "lucide-react";

export function UpwordToast() {
  const { toasts, removeToast } = useToastStore();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      style={{ bottom: "calc(env(safe-area-inset-bottom, 0px) + 92px)" }}
      className="fixed right-4 left-4 sm:left-auto sm:right-6 z-50 flex flex-col gap-2.5 pointer-events-none max-w-sm ml-auto"
    >
      {toasts.map((toast) => (
        <ToastCard key={toast.id} toast={toast} onClose={() => removeToast(toast.id)} />
      ))}
    </div>
  );
}

function ToastCard({ toast, onClose }: { toast: ToastItem; onClose: () => void }) {
  const icons = {
    success: <CheckCircle2 className="w-4 h-4 text-[var(--ink)] shrink-0" />,
    info: <Info className="w-4 h-4 text-[var(--ink)] shrink-0" />,
    warning: <AlertTriangle className="w-4 h-4 text-[var(--ink)] shrink-0" />,
    error: <AlertCircle className="w-4 h-4 text-[var(--mut)] shrink-0" />,
    vault: <Bookmark className="w-4 h-4 text-[var(--ink)] shrink-0" />,
  };

  return (
    <div
      className="pointer-events-auto flex items-start justify-between gap-3 p-3.5 rounded-2xl glass shadow-lg"
      role="status"
    >
      <div className="flex items-start gap-2.5 min-w-0">
        <div className="mt-0.5">{icons[toast.type]}</div>
        <div className="space-y-0.5 min-w-0">
          {toast.title && (
            <p className="text-xs font-bold text-[var(--ink)] truncate">{toast.title}</p>
          )}
          <p className="text-xs text-[var(--t2)] leading-relaxed break-words">
            {toast.message}
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Tutup notifikasi"
        className="min-w-[44px] min-h-[44px] -mr-2 -my-2 flex items-center justify-center rounded-xl text-[var(--t3)] hover:text-[var(--ink)]"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
