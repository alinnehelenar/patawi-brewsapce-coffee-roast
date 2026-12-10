import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useRoastery } from '../../state/RoasteryContext';

export function ToastHost() {
  const { toasts, dismissToast } = useRoastery();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-20 left-1/2 -translate-x-1/2 sm:left-auto sm:right-5 sm:translate-x-0 z-50 w-[calc(100%-2rem)] max-w-sm space-y-2 pointer-events-none"
    >
      {toasts.map((toast) => {
        const style =
          toast.type === 'success'
            ? 'bg-[#3E2723] text-[#FAF7F4] border-[#D99B52]/50'
            : toast.type === 'error'
              ? 'bg-[#B3261E] text-white border-[#B3261E]'
              : 'bg-[#FCFBF9] text-[#3E2723] border-[#EAE2D9]';

        return (
          <div
            key={toast.id}
            role="status"
            className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-2xl border shadow-md text-sm font-medium ${style}`}
          >
            {toast.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0 text-[#D99B52]" />
            ) : toast.type === 'error' ? (
              <AlertCircle className="w-4 h-4 shrink-0 text-white" />
            ) : (
              <Info className="w-4 h-4 shrink-0 text-[#8A7468]" />
            )}
            <p className="flex-1 leading-snug">{toast.message}</p>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Tutup notifikasi"
              className="p-1 rounded-lg opacity-75 hover:opacity-100 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
