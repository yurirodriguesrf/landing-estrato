"use client";

import { Wallet, Percent, Receipt, PieChart as PieIcon, Target, TrendingDown } from "lucide-react";

/* Dashboard product preview — mirrors the real app's dashboard (dark theme) */
export default function DashboardPreview() {
  return (
    <section className="py-14 md:py-24 bg-[#1F2124]" id="dashboard">
      <div className="max-w-6xl mx-auto px-6">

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
              className="ml-3 flex-1 max-w-xs bg-[#1F2124] border border-[#3A3D42] rounded px-3 py-1 text-[#7C7972] text-xs"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              app.metodoestrato.com
            </div>
          </div>

          {/* Dashboard — scales down on smaller screens */}
          <div className="overflow-x-auto">
            <div style={{ minWidth: 860 }}>
              <Dashboard />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

/* ─── Inline dashboard — mirrors app.metodoestrato.com/estrategia/dashboard ── */

function Dashboard() {
  return (
    <div style={s.root}>
      {/* KPI strip */}
      <div style={s.kpiStrip}>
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
      <div style={s.mainRow}>
        <div style={{ ...s.panel, ...s.chartPanel }}>
          <div style={s.cardHead}>
            <div>
              <div style={s.cardTitle}>Faturamento diário</div>
              <div style={s.cardSub}>23 dias com fechamento</div>
            </div>
            <div style={s.cardValue}>R$ 33.255,00</div>
          </div>
          <RevenueChart />
        </div>

        <div style={{ ...s.panel, ...s.donutPanel }}>
          <div style={{ marginBottom: 18 }}>
            <div style={s.cardTitle}>Formas de pagamento</div>
            <div style={s.cardSub}>No mês</div>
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
    <div style={s.kpiCard}>
      <div style={s.kpiTopRow}>
        <span style={{ ...s.kpiIconTile, background: `${color}1F`, borderColor: `${color}38`, color }}>
          <Icon style={{ width: 16, height: 16 }} />
        </span>
        {pill && (
          <span style={{ ...s.kpiPill, background: `${ACCENT.red}1A`, color: ACCENT.red }}>
            <TrendingDown style={{ width: 11, height: 11 }} />
            {pill.text}
          </span>
        )}
      </div>
      <div style={s.kpiLabel}>{label}</div>
      <div style={s.kpiValue}>{value}</div>
      <div style={s.kpiNote}>{note}</div>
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
    <div style={s.chartWrap}>
      <div style={s.chartYAxis}>
        {yTicks.map(v => <span key={v}>{fmtK(v)}</span>)}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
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
        <div style={s.chartXAxis}>
          {REVENUE_VALUES.map((_, i) => (
            <span key={i}>{String(i + 1).padStart(2, "0")}</span>
          ))}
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
    <div style={s.donutWrap}>
      <div style={s.donutRing}>
        <svg width="132" height="132" viewBox="0 0 132 132">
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
        <div style={s.donutCenter}>
          <div style={s.donutTotal}>33,3k</div>
          <div style={s.donutTotalLabel}>Total</div>
        </div>
      </div>
      <div style={s.legendCol}>
        {PAYMENT_METHODS.map(m => (
          <div key={m.label} style={s.legendRow}>
            <span style={{ ...s.legendDot, background: m.color }} />
            <span style={s.legendLabel}>{m.label}</span>
            <span style={s.legendPct}>{m.pct}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Style objects ─────────────────────────────────────────────────────────── */

const s = {
  root: {
    background: "#1F2124", color: "#F2F0E9",
    fontFamily: "'Manrope',system-ui,sans-serif",
    WebkitFontSmoothing: "antialiased" as const,
    display: "flex" as const, flexDirection: "column" as const, gap: 16,
    padding: "26px 26px 30px",
  },
  kpiStrip: { display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 12 },
  kpiCard: { background: "#2A2D32", border: "1px solid rgba(242,240,233,.08)", borderRadius: 14, padding: "14px 14px 15px", display: "flex" as const, flexDirection: "column" as const, gap: 9 },
  kpiTopRow: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8 },
  kpiIconTile: { width: 30, height: 30, borderRadius: 9, border: "1px solid", display: "flex" as const, alignItems: "center", justifyContent: "center", flexShrink: 0 },
  kpiPill: { display: "inline-flex" as const, alignItems: "center", gap: 3, fontFamily: "'Courier New',monospace", fontSize: 10, fontWeight: 600, padding: "3px 7px", borderRadius: 999 },
  kpiLabel: { fontFamily: "'Courier New',monospace", fontSize: 9, letterSpacing: ".1em", textTransform: "uppercase" as const, color: "#7C7972" },
  kpiValue: { fontFamily: "'DM Serif Display',Georgia,serif", fontSize: 22, color: "#F2F0E9", lineHeight: 1, letterSpacing: "-.01em", marginTop: -2 },
  kpiNote: { fontFamily: "'Courier New',monospace", fontSize: 10, color: "#7C7972" },
  mainRow: { display: "grid", gridTemplateColumns: "2fr 1fr", gap: 12 },
  panel: { background: "#2A2D32", border: "1px solid rgba(242,240,233,.08)", borderRadius: 14, padding: 18 },
  chartPanel: { minWidth: 0 },
  donutPanel: { minWidth: 0 },
  cardHead: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, marginBottom: 18 },
  cardTitle: { fontFamily: "'DM Serif Display',Georgia,serif", fontSize: 16, color: "#F2F0E9", lineHeight: 1 },
  cardSub: { fontFamily: "'Courier New',monospace", fontSize: 10, color: "#7C7972", marginTop: 6 },
  cardValue: { fontFamily: "'Courier New',monospace", fontSize: 13, color: "#F2F0E9", flexShrink: 0 },
  chartWrap: { display: "flex", gap: 8 },
  chartYAxis: { display: "flex", flexDirection: "column" as const, justifyContent: "space-between", fontFamily: "'Courier New',monospace", fontSize: 9, color: "#7C7972", height: CHART_H, flexShrink: 0, width: 22, textAlign: "right" as const },
  chartXAxis: { display: "flex", justifyContent: "space-between", marginTop: 6, fontFamily: "'Courier New',monospace", fontSize: 8, color: "#7C7972" },
  donutWrap: { display: "flex", alignItems: "center", gap: 18 },
  donutRing: { position: "relative" as const, width: 132, height: 132, flexShrink: 0 },
  donutCenter: { position: "absolute" as const, inset: 0, display: "flex" as const, flexDirection: "column" as const, alignItems: "center", justifyContent: "center", pointerEvents: "none" as const },
  donutTotal: { fontFamily: "'DM Serif Display',Georgia,serif", fontSize: 17, color: "#F2F0E9", lineHeight: 1 },
  donutTotalLabel: { fontFamily: "'Courier New',monospace", fontSize: 8.5, letterSpacing: ".12em", textTransform: "uppercase" as const, color: "#7C7972", marginTop: 5 },
  legendCol: { display: "flex" as const, flexDirection: "column" as const, gap: 10, flex: 1, minWidth: 0 },
  legendRow: { display: "flex", alignItems: "center", gap: 8, minWidth: 0 },
  legendDot: { width: 8, height: 8, borderRadius: "50%", flexShrink: 0 },
  legendLabel: { fontSize: 12.5, color: "#B8B4AC", flex: 1, overflow: "hidden" as const, textOverflow: "ellipsis" as const, whiteSpace: "nowrap" as const },
  legendPct: { fontFamily: "'Courier New',monospace", fontSize: 12, color: "#F2F0E9", flexShrink: 0 },
} as const;
