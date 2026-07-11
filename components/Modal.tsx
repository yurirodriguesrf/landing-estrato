"use client";

import { useEffect, useRef } from "react";

interface ModalProps {
  id: string;
  title: string;
  eyebrow: string;
  date: string;
  children: React.ReactNode;
  isOpen: boolean;
  onClose: () => void;
  onSwitchTo?: () => void;
  switchLabel?: string;
}

export default function Modal({
  title,
  eyebrow,
  date,
  children,
  isOpen,
  onClose,
}: ModalProps) {
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
    >
      <div
        ref={boxRef}
        className="relative bg-estrato-surface border border-estrato-border rounded-xl w-full max-w-2xl max-h-[90vh] flex flex-col"
      >
        <div className="p-8 pb-4 border-b border-estrato-border">
          <button
            onClick={onClose}
            aria-label="Fechar"
            className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center text-estrato-cream/50 hover:text-estrato-cream transition-colors text-xl"
          >
            ×
          </button>
          <div className="font-mono text-xs text-estrato-terracota uppercase tracking-widest mb-2">
            {eyebrow}
          </div>
          <h2 className="font-serif text-2xl text-estrato-cream">{title}</h2>
          <p className="text-xs text-estrato-cream/40 mt-1 font-mono">{date}</p>
        </div>
        <div className="overflow-y-auto p-8 text-sm text-estrato-cream/70 leading-relaxed [&_h2]:text-estrato-cream [&_h2]:font-serif [&_h2]:text-lg [&_h2]:mt-6 [&_h2]:mb-2 [&_a]:text-estrato-terracota [&_a]:underline [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1">
          {children}
        </div>
      </div>
    </div>
  );
}
