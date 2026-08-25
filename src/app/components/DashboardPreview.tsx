"use client";

import { Wallet, Percent, Receipt, PieChart as PieIcon, Target, TrendingDown } from "lucide-react";
import Reveal from "./RevealWrapper";

/* Dashboard product preview — mirrors the real app's dashboard (dark theme) */
export default function DashboardPreview() {
  return (
    <section className="py-14 md:py-24 bg-[#1F2124]" id="dashboard">
      <Reveal className="max-w-6xl mx-auto px-4 sm:px-6" as="div">

        {/* Header */}
        <div className="text-center mb-10">
          <span
            className="text-[#C16B45]/70 text-xs font-semibold uppercase tracking-widest block mb-3"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            O painel
          </span>
          <h2
            className="text-[#F2F0E9] text-3xl md:text-4xl"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Gestão em tempo real.<br />Sem planilha. Sem achismo.
          </h2>
        </div>

        {/* Browser frame */}
        <div className="rounded-xl border border-[#3A3D42] overflow-hidden shadow-2xl">
          {/* Chrome bar */}
          <div className="flex items-center gap-2 bg-[#2A2D32] border-b border-[#3A3D42] px-4 py-3">
            <span className="w-3 h-3 rounded-full bg-[#3A3D42]" />
            <span className="w-3 h-3 rounded-full bg-[#3A3D42]" />
            <span className="w-3 h-3 rounded-full bg-[#3A3D42]" />
            <div
              className="ml-3 flex-1 max-w-xs bg-[#1F2124] border border-[#3A3D42] rounded px-3 py-1 text-[#7C7972] text-xs truncate"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              app.metodoestrato.com
            </div>
          </div>

          {/* Dashboard — reflows on mobile, never requires hidden horizontal scroll */}
          <Dashboard />
        </div>

      </Reveal>
    </section>
  );
}

/* ─── Inline dashboard — mirrors app.metodoestrato.com/estrategia/dashboard ── */

function Dashboard() {
  return (
    <div
      className="bg-[#1F2124] text-[#F2F0E9] antialiased flex flex-col gap-3 sm:gap-4 p-4 sm:p-6 md:p-[26px]"
      style={{ fontFamily: "'Manrope',system-ui,sans-serif" }}
    >
      {/* KPI strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3">
        <KpiCard icon={Wallet} accent="orange" label="Faturamento" value="R$ 33.255,00" note="66.5% da meta" />
        <KpiCard
          icon={Percent} accent="amber" label="CMV médio" value="2.6%" note="Meta: 30.0%"
          pill={{ text: "+27.4%", tone: "down" }}
        />
        <KpiCard icon={Receipt} accent="blue" label="Ticket médio" value="R$ 28,09" note="Sem mês anterior" />
        <KpiCard icon={PieIcon} accent="green" label="Margem operacional" value="61.6%" note="Meta: 15.0%" />
        <KpiCard icon={Target} accent="amber" label="Projeção do mês" value="R$ 41.236,20" note="82.5% da meta" />
      </div>

      {/* Gráfico + Formas de pagamento */}
      <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-3">
        <div className="bg-[#2A2D32] border border-white/[0.08] rounded-[14px] p-4 sm:p-[18px] min-w-0">
          <div className="flex items-start justify-between gap-3 mb-4 sm:mb-[18px]">
            <div>
              <div className="text-[15px] sm:text-base" style={{ fontFamily: "'DM Serif Display',Georgia,serif" }}>
                Faturamento diário
              </div>
              <div className="text-[10px] text-[#7C7972] mt-1.5" style={{ fontFamily: "'Courier New',monospace" }}>
                23 dias com fechamento
              </div>
            </div>
            <div className="text-xs sm:text-[13px] flex-shrink-0" style={{ fontFamily: "'Courier New',monospace" }}>
              R$ 33.255,00
            </div>
          </div>
          <RevenueChart />
        </div>

        <div className="bg-[#2A2D32] border border-white/[0.08] rounded-[14px] p-4 sm:p-[18px] min-w-0">
          <div className="mb-4 sm:mb-[18px]">
            <div className="text-[15px] sm:text-base" style={{ fontFamily: "'DM Serif Display',Georgia,serif" }}>
              Formas de pagamento
            </div>
            <div className="text-[10px] text-[#7C7972] mt-1.5" style={{ fontFamily: "'Courier New',monospace" }}>
              No mês
            </div>
          </div>
          <PaymentDonut />
        </div>
      </div>
    </div>
  );
}

/* ─── KPI card ───────────────────────────────────────────────────────────── */

const ACCENT: Record<string, string> = {
  orange: "#C16B45",
  amber: "#E8A838",
  blue: "#5B8CDB",
  green: "#4CAF82",
  red: "#E05C5C",
};

function KpiCard({ icon: Icon, accent, label, value, note, pill }: {
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  accent: keyof typeof ACCENT; label: string; value: string; note: string;
  pill?: { text: string; tone: "down" | "up" };
}) {
  const color = ACCENT[accent];
  return (
    <div className="bg-[#2A2D32] border border-white/[0.08] rounded-[14px] p-3 sm:p-3.5 flex flex-col gap-2 min-w-0">
      <div className="flex items-start justify-between gap-2">
        <span
          className="w-[30px] h-[30px] rounded-[9px] border flex items-center justify-center flex-shrink-0"
          style={{ background: `${color}1F`, borderColor: `${color}38`, color }}
        >
          <Icon style={{ width: 16, height: 16 }} />
        </span>
        {pill && (
          <span
            className="inline-flex items-center gap-1 text-[10px] font-semibold px-1.5 py-1 rounded-full flex-shrink-0"
            style={{ fontFamily: "'Courier New',monospace", background: `${ACCENT.red}1A`, color: ACCENT.red }}
          >
            <TrendingDown style={{ width: 11, height: 11 }} />
            {pill.text}
          </span>
        )}
      </div>
      <div
        className="text-[9px] tracking-[.1em] uppercase text-[#7C7972] truncate"
        style={{ fontFamily: "'Courier New',monospace" }}
      >
        {label}
      </div>
      <div
        className="text-base sm:text-lg md:text-[22px] leading-none tracking-[-.01em] break-words"
        style={{ fontFamily: "'DM Serif Display',Georgia,serif" }}
      >
        {value}
      </div>
      <div className="text-[10px] text-[#7C7972] truncate" style={{ fontFamily: "'Courier New',monospace" }}>
        {note}
      </div>
    </div>
  );
}

/* ─── Revenue chart (smooth area, hand-plotted) ─────────────────────────── */

const REVENUE_VALUES = [
  1300, 1150, 1300, 1420, 1650, 1850, 1950, 1700, 1300, 1050, 1150, 1300,
  1650, 1900, 1750, 1350, 1150, 1300, 1550, 1750, 1900, 1700, 1500,
];
const CHART_W = 800;
const CHART_H = 170;
const CHART_MAX = 2000;

function smoothPath(points: { x: number; y: number }[]) {
  let d = `M ${points[0].x},${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i === 0 ? i : i - 1];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2 < points.length ? i + 2 : i + 1];
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${c1x},${c1y} ${c2x},${c2y} ${p2.x},${p2.y}`;
  }
  return d;
}

function RevenueChart() {
  const n = REVENUE_VALUES.length;
  const points = REVENUE_VALUES.map((v, i) => ({
    x: (i / (n - 1)) * CHART_W,
    y: CHART_H - (v / CHART_MAX) * CHART_H,
  }));
  const linePath = smoothPath(points);
  const areaPath = `${linePath} L ${CHART_W},${CHART_H} L 0,${CHART_H} Z`;
  const yTicks = [2000, 1500, 1000, 500, 0];
  const fmtK = (v: number) => (v >= 1000 ? `${Math.round(v / 1000)}k` : String(v));

  return (
    <div className="flex gap-2">
      <div
        className="flex flex-col justify-between text-[9px] text-[#7C7972] flex-shrink-0 w-[22px] text-right"
        style={{ fontFamily: "'Courier New',monospace", height: CHART_H }}
      >
        {yTicks.map(v => <span key={v}>{fmtK(v)}</span>)}
      </div>
      <div className="flex-1 min-w-0">
        <svg width="100%" height={CHART_H} viewBox={`0 0 ${CHART_W} ${CHART_H}`} preserveAspectRatio="none">
          <defs>
            <linearGradient id="revenueAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C16B45" stopOpacity={0.38} />
              <stop offset="100%" stopColor="#C16B45" stopOpacity={0} />
            </linearGradient>
          </defs>
          {yTicks.map(v => (
            <line
              key={v} x1={0} x2={CHART_W}
              y1={CHART_H - (v / CHART_MAX) * CHART_H} y2={CHART_H - (v / CHART_MAX) * CHART_H}
              stroke="rgba(242,240,233,.08)" strokeDasharray="3 6"
            />
          ))}
          <path d={areaPath} fill="url(#revenueAreaGrad)" />
          <path d={linePath} fill="none" stroke="#C16B45" strokeWidth={2.5} strokeLinecap="round" />
        </svg>
        {/* Day labels: full row on wider screens, condensed range on mobile to avoid 23-way cramming */}
        <div
          className="hidden sm:flex justify-between mt-1.5 text-[8px] text-[#7C7972]"
          style={{ fontFamily: "'Courier New',monospace" }}
        >
          {REVENUE_VALUES.map((_, i) => (
            <span key={i}>{String(i + 1).padStart(2, "0")}</span>
          ))}
        </div>
        <div
          className="flex sm:hidden justify-between mt-1.5 text-[9px] text-[#7C7972]"
          style={{ fontFamily: "'Courier New',monospace" }}
        >
          <span>01</span>
          <span>{String(REVENUE_VALUES.length).padStart(2, "0")}</span>
        </div>
      </div>
    </div>
  );
}

/* ─── Payment donut ──────────────────────────────────────────────────────── */

const PAYMENT_METHODS = [
  { label: "PIX", pct: 39, color: ACCENT.orange },
  { label: "Crédito", pct: 22, color: ACCENT.amber },
  { label: "Débito", pct: 25, color: ACCENT.blue },
  { label: "Dinheiro", pct: 11, color: ACCENT.green },
  { label: "Outros", pct: 3, color: "#7C7972" },
];

function PaymentDonut() {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const gap = 3;
  const usable = circumference - gap * PAYMENT_METHODS.length;

  const segments = PAYMENT_METHODS.reduce<{ label: string; color: string; len: number; offset: number }[]>(
    (acc, m) => {
      const len = (m.pct / 100) * usable;
      const prevEnd = acc.length > 0 ? acc[acc.length - 1].offset + acc[acc.length - 1].len + gap : 0;
      acc.push({ label: m.label, color: m.color, len, offset: prevEnd });
      return acc;
    },
    []
  );

  return (
    <div className="flex items-center gap-4 sm:gap-[18px]">
      <div className="relative w-[110px] h-[110px] sm:w-[132px] sm:h-[132px] flex-shrink-0">
        <svg width="100%" height="100%" viewBox="0 0 132 132">
          <circle cx="66" cy="66" r={radius} fill="none" stroke="#34373D" strokeWidth="20" />
          {segments.map(seg => (
            <circle
              key={seg.label} cx="66" cy="66" r={radius} fill="none"
              stroke={seg.color} strokeWidth="20"
              strokeDasharray={`${seg.len} ${circumference - seg.len}`}
              strokeDashoffset={-seg.offset}
              transform="rotate(-90 66 66)"
            />
          ))}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <div className="text-base sm:text-[17px] leading-none" style={{ fontFamily: "'DM Serif Display',Georgia,serif" }}>
            33,3k
          </div>
          <div
            className="text-[8.5px] tracking-[.12em] uppercase text-[#7C7972] mt-1.5"
            style={{ fontFamily: "'Courier New',monospace" }}
          >
            Total
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-2.5 flex-1 min-w-0">
        {PAYMENT_METHODS.map(m => (
          <div key={m.label} className="flex items-center gap-2 min-w-0">
            <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: m.color }} />
            <span className="text-xs sm:text-[12.5px] text-[#B8B4AC] flex-1 truncate">{m.label}</span>
            <span className="text-xs sm:text-[12px] flex-shrink-0" style={{ fontFamily: "'Courier New',monospace" }}>
              {m.pct}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
