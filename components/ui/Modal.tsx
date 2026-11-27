"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Props = { open: boolean; onClose: () => void; label: string; children: ReactNode; wide?: boolean; dark?: boolean };

/** Accessible modal on the native <dialog>: focus trap, Esc to close, click outside to close. */
export function Modal({ open, onClose, label, children, wide, dark }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      document.documentElement.style.overflow = "hidden";
    } else if (!open && d.open) {
      d.close();
    }
    if (!open) document.documentElement.style.overflow = "";
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      className={`m-auto p-0 rounded-[22px] overflow-hidden w-[calc(100%-40px)] ${wide ? "max-w-[880px]" : "max-w-[520px]"} ${dark ? "bg-black" : "bg-paper"} shadow-[0_30px_80px_-20px_rgba(0,0,0,.5)] backdrop:bg-ink/60`}
    >
      {open && (
        <div className="relative">
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-white/95 text-ink text-xl cursor-pointer grid place-items-center"
          >
            ×
          </button>
          {children}
        </div>
      )}
    </dialog>
  );
}
