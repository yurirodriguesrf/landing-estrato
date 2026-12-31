"use client";

import { useEffect, useRef } from "react";

interface ModalProps {
  id: string;
  title: string;
  eyebrow?: string;
  subtitle?: string;
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  /** Quando muda, o conteúdo volta ao topo (formulários em etapas). */
  scrollKey?: string | number;
}

export default function Modal({
  id,
  title,
  eyebrow = "Documento legal",
  subtitle = "Última atualização: dezembro de 2026",
  isOpen,
  onClose,
  children,
  scrollKey,
}: ModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<Element | null>(null);
  const corpoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (corpoRef.current) corpoRef.current.scrollTop = 0;
  }, [scrollKey]);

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
      <div ref={dialogRef} className="bg-obsidian border border-hairline-dark rounded-[2px] on-dark max-w-2xl w-full max-h-[85vh] flex flex-col overflow-hidden">
        <div className="p-6 border-b border-hairline-dark flex-shrink-0">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div
                className="text-accent-dark text-xs font-semibold uppercase tracking-widest mb-1"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {eyebrow}
              </div>
              <h2
                className="text-on-dark text-xl font-semibold"
                id={`${id}-titulo`}
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {title}
              </h2>
              <p
                className="text-on-dark-muted text-xs mt-1"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                {subtitle}
              </p>
            </div>
            <button
              ref={closeBtnRef}
              onClick={onClose}
              aria-label="Fechar"
              className="text-on-dark-muted hover:text-on-dark text-2xl leading-none transition-colors flex-shrink-0 min-w-12 min-h-12 flex items-center justify-center"
            >
              ×
            </button>
          </div>
        </div>
        <div
          ref={corpoRef}
          className="overflow-y-auto p-6 text-on-dark-muted text-sm leading-relaxed flex-1"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
