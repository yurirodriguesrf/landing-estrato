"use client";

import { useEffect, useRef, useState } from "react";

interface StatItemProps {
  target: number;
  suffix?: string;
  label: string;
}

function StatItem({ target, suffix = "", label }: StatItemProps) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const animated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const run = () => {
      if (animated.current) return;
      animated.current = true;
      if (prefersReduced) {
        setValue(target);
        return;
      }
      const duration = 1400;
      let startTime: number | null = null;
      const step = (ts: number) => {
        if (!startTime) startTime = ts;
        const elapsed = ts - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setValue(Math.round(eased * target));
        if (progress < 1) requestAnimationFrame(step);
        else setValue(target);
      };
      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            run();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="text-center">
      <div
        className="text-4xl md:text-5xl font-bold text-[#C16B45] tabular-nums"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        {value}{suffix}
      </div>
      <div
        className="mt-2 text-[#F2F0E9]/60 text-sm"
        style={{ fontFamily: "var(--font-sans)" }}
      >
        {label}
      </div>
    </div>
  );
}

export default function StatsCounter() {
  return (
    <section
      className="py-16 border-y border-[#2E3237]"
      aria-label="Números do método"
    >
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-10">
        <StatItem target={14} label="Dias grátis" />
        <StatItem target={4} label="Camadas de gestão" />
        <StatItem target={3} suffix="min" label="Por dia de fechamento" />
        <StatItem target={0} label="Planilhas necessárias" />
      </div>
    </section>
  );
}
