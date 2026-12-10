import { AlertTriangle } from 'lucide-react';

interface ConfirmModalProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  danger?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmModal({
  open,
  title,
  description,
  confirmLabel = 'Ya, Lanjutkan',
  cancelLabel = 'Batal',
  danger = false,
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
      className="fixed inset-0 z-50 bg-[#3E2723]/40 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="bg-white border border-[#EAE2D9] rounded-2xl shadow-lg max-w-sm w-full p-5 space-y-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#F5EDE4] flex items-center justify-center shrink-0">
            <AlertTriangle className={`w-5 h-5 ${danger ? 'text-[#B3261E]' : 'text-[#8A5A00]'}`} />
          </div>
          <div className="space-y-1">
            <h2 id="confirm-modal-title" className="font-editorial text-lg font-semibold text-[#3E2723]">
              {title}
            </h2>
            <p className="text-sm text-[#8A7468] leading-relaxed">{description}</p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-2">
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-[#F5EDE4] text-[#3E2723] text-sm font-medium hover:bg-[#EAE2D9] transition-colors cursor-pointer"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`min-h-[44px] px-4 py-2 rounded-xl text-white text-sm font-medium transition-colors cursor-pointer ${
              danger ? 'bg-[#B3261E] hover:bg-[#931E17]' : 'bg-[#3E2723] hover:bg-[#52342F]'
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
