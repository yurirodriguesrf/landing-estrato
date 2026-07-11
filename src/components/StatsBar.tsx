"use client";

import { useEffect, useRef, useState } from "react";

const stats = [
  { count: 14, suffix: "", label: "Dias grátis" },
  { count: 4, suffix: "", label: "Camadas de gestão" },
  { count: 3, suffix: "min", label: "Por dia de fechamento" },
  { count: 0, suffix: "", label: "Planilhas necessárias" },
];

function useCounter(target: number, suffix: string, active: boolean) {
  const [value, setValue] = useState("0" + suffix);

  useEffect(() => {
    if (!active) return;
    if (target === 0) { setValue("0" + suffix); return; }
    const duration = 1400;
    const startTime = performance.now();
    const step = (ts: number) => {
      const elapsed = ts - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target) + suffix);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [active, target, suffix]);

  return value;
}

function StatItem({ count, suffix, label, active }: { count: number; suffix: string; label: string; active: boolean }) {
  const val = useCounter(count, suffix, active);
  return (
    <div className="flex flex-col items-center gap-1 py-6">
      <div className="font-mono text-4xl font-semibold text-[#C16B45]">{val}</div>
      <div className="text-[#8B8A85] text-sm">{label}</div>
    </div>
  );
}

export default function StatsBar() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => { if (entries[0].isIntersecting) { setActive(true); observer.disconnect(); } },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="border-y border-[#2E3237] bg-[#272A2E]"
      aria-label="Números do método"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 divide-x divide-[#2E3237]">
        {stats.map((s) => (
          <StatItem key={s.label} {...s} active={active} />
        ))}
      </div>
    </section>
  );
}
