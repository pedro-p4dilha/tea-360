import { X } from "lucide-react";
import { ReactNode } from "react";

export function Modal({ title, children, onClose }: { title: string; children: ReactNode; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-ink/50 p-4" role="dialog" aria-modal="true" aria-label={title}>
      <div className="max-h-[90vh] w-full max-w-2xl overflow-auto rounded-[28px] bg-white p-6 shadow-soft">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 className="text-2xl font-bold text-ink">{title}</h2>
          <button
            className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-slate-100 text-ink transition hover:bg-orange-soft"
            onClick={onClose}
            aria-label="Fechar"
            type="button"
          >
            <X size={22} strokeWidth={2.5} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
