"use client";

import { useState } from "react";

interface FaqItemProps {
  question: string;
  answer: string;
}

export default function FaqItem({ question, answer }: FaqItemProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-estrato-border">
      <button
        className="w-full flex items-center justify-between gap-4 py-5 text-left"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="text-estrato-cream font-sans text-base">{question}</span>
        <span
          className={`flex-shrink-0 w-6 h-6 flex items-center justify-center border border-estrato-border rounded-full text-estrato-terracota transition-transform ${
            open ? "rotate-45" : ""
          }`}
          aria-hidden="true"
        >
          +
        </span>
      </button>
      <div className={`faq-answer ${open ? "open" : ""}`}>
        <div>
          <p className="pb-5 text-estrato-cream/60 font-sans text-sm leading-relaxed">{answer}</p>
        </div>
      </div>
    </div>
  );
}
