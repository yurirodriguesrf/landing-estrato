"use client";

import { useEffect, useRef } from "react";

interface ModalProps {
  id: string;
  title: string;
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export default function Modal({ id, title, isOpen, onClose, children }: ModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<Element | null>(null);

  useEffect(() => {
    if (isOpen) {
      triggerRef.current = document.activeElement;
      document.body.style.overflow = "hidden";
      closeBtnRef.current?.focus();
    } else {
      document.body.style.overflow = "";
      (triggerRef.current as HTMLElement | null)?.focus?.();
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;

      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/70 z-[1000] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`${id}-titulo`}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div ref={dialogRef} className="bg-[#15171A] rounded-xl max-w-2xl w-full max-h-[85vh] flex flex-col overflow-hidden">
        <div className="p-6 border-b border-[#262B2E] flex-shrink-0">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div
                className="text-[#C16B45] text-xs font-semibold uppercase tracking-widest mb-1"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                Documento legal
              </div>
              <h2
                className="text-[#F2F0E9] text-xl font-semibold"
                id={`${id}-titulo`}
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {title}
              </h2>
              <p
                className="text-[#F2F0E9]/50 text-xs mt-1"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                Última atualização: julho de 2026
              </p>
            </div>
            <button
              ref={closeBtnRef}
              onClick={onClose}
              aria-label="Fechar"
              className="text-[#F2F0E9]/50 hover:text-[#F2F0E9] text-2xl leading-none transition-colors flex-shrink-0 mt-1"
            >
              ×
            </button>
          </div>
        </div>
        <div
          className="overflow-y-auto p-6 text-[#F2F0E9]/80 text-sm leading-relaxed flex-1"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
