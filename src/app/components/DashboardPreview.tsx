"use client";

/* Dashboard product preview — full vivid-palette version */
export default function DashboardPreview() {
  return (
    <section className="py-14 md:py-24 bg-[#1F2124]" id="dashboard">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-10">
          <span
            className="text-[#E8714A]/70 text-xs font-semibold uppercase tracking-widest block mb-3"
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
            <div style={{ minWidth: 900 }}>
              <Dashboard />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

/* ─── Inline dashboard ──────────────────────────────────────────────────────── */

function Dashboard() {
  return (
    <div style={s.root}>
      {/* Sidebar */}
      <aside style={s.sidebar}>
        <div style={s.logoWrap}>
          <div style={s.logo}>Método Estrato</div>
          <div style={s.logoSub}>Painel de gestão</div>
        </div>
        <div style={s.navLabel}>Principal</div>
        <NavItem icon="grid" label="Dashboard" active />
        <NavItem icon="dollar" label="Fechamentos" />
        <NavItem icon="coffee" label="Produtos & CMV" />
        <NavItem icon="chart" label="DRE" />
        <NavItem icon="clock" label="Despesas" />
        <div style={{ ...s.navLabel, marginTop: 14 }}>Inteligência</div>
        <NavItem icon="chat" label="Estela IA" />
        <NavItem icon="bars" label="Metas" />
        <div style={{ flex: 1 }} />
        <div style={s.user}>
          <div style={s.avatar}>CA</div>
          <div>
            <div style={s.userName}>Café Aurora</div>
            <div style={s.userRole}>Plano Premium</div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div style={s.main}>
        {/* Topbar */}
        <div style={s.topbar}>
          <div>
            <div style={s.pageTitle}>Dashboard</div>
            <div style={s.breadcrumb}>Junho 2025 · semana 24</div>
          </div>
          <div style={s.topRight}>
            <div style={s.periodPill}>
              <CalIcon /> Jun 2025 ▾
            </div>
            <button style={s.closeBtn}>✓ Fechar o dia</button>
          </div>
        </div>

        {/* Content */}
        <div style={s.content}>

          {/* KPI strip */}
          <div style={s.kpiStrip}>
            <KpiCard color="#3EC882" label="Faturamento hoje" value="R$ 1.840" delta="+14%" deltaKind="up" sub="vs. semana passada" />
            <KpiCard color="#F5A623" label="CMV médio" value="33,8%" delta="+2,1 pp" deltaKind="warn" sub="meta: 31%" />
            <KpiCard color="#3A3D42" label="Ticket médio" value="R$ 28,40" delta="+R$1,20" deltaKind="up" sub="64 atendimentos" />
            <KpiCard color="#E8714A" label="Meta mensal" value="R$ 31,4k" progress={62} />
          </div>

          {/* Mid row */}
          <div style={s.midRow}>
            {/* Bar chart card */}
            <div style={s.card}>
              <div style={s.cardHead}>
                <div style={s.cardTitle}>Faturamento — últimos 7 dias</div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={s.legend}>
                    <div style={s.legItem}><div style={{ ...s.legDot, background: "#E8714A", boxShadow: "0 0 5px rgba(232,113,74,.5)" }} />Faturamento</div>
                    <div style={s.legItem}><div style={{ ...s.legDot, background: "#F5A623", opacity: .85, boxShadow: "0 0 4px rgba(245,166,35,.45)" }} />CMV (R$)</div>
                  </div>
                  <div style={s.cardTag}>Diário</div>
                </div>
              </div>
              <BarChart />
              {/* Donut */}
              <div style={s.donutSection}>
                <div style={s.donutLabel}>Formas de pagamento — hoje</div>
                <div style={s.donutWrap}>
                  <svg style={{ filter: "drop-shadow(0 0 5px rgba(62,200,130,.35))" }} width="70" height="70" viewBox="0 0 70 70">
                    <circle cx="35" cy="35" r="24" fill="none" stroke="#34373D" strokeWidth="12" />
                    <circle cx="35" cy="35" r="24" fill="none" stroke="#3EC882" strokeWidth="12" strokeDasharray="87.6 63" strokeLinecap="butt" transform="rotate(-90 35 35)" />
                    <circle cx="35" cy="35" r="24" fill="none" stroke="#5B9BD5" strokeWidth="12" strokeDasharray="33.3 117.3" strokeLinecap="butt" strokeDashoffset="-87.6" transform="rotate(-90 35 35)" />
                    <circle cx="35" cy="35" r="24" fill="none" stroke="#F5A623" strokeWidth="12" strokeDasharray="30.2 120.4" strokeLinecap="butt" strokeDashoffset="-120.9" transform="rotate(-90 35 35)" />
                    <text x="35" y="38" textAnchor="middle" fill="#F2F0E9" fontFamily="'Courier New',monospace" fontSize="10" fontWeight="700">58%</text>
                    <text x="35" y="49" textAnchor="middle" fill="#7C7972" fontFamily="'Courier New',monospace" fontSize="7">PIX</text>
                  </svg>
                  <div style={{ display: "flex", flexDirection: "column", gap: 5, flex: 1 }}>
                    <DlRow color="#3EC882" label="PIX" pct="58%" />
                    <DlRow color="#5B9BD5" label="Débito" pct="22%" />
                    <DlRow color="#F5A623" label="Crédito" pct="20%" />
                  </div>
                </div>
              </div>
            </div>

            {/* DRE card */}
            <div style={{ ...s.card, width: 310, flexShrink: 0 }}>
              <div style={{ ...s.cardHead, marginBottom: 8 }}>
                <div style={s.cardTitle}>DRE — Junho</div>
                <div style={s.cardTag}>Acumulado</div>
              </div>
              <DreRow label="Faturamento bruto" strong fill="#E8714A" fillW={100} fillOpacity={.7} val="R$ 31.440" />
              <DreRow label="Impostos & deduções" fill="#E05555" fillW={12} fillOpacity={.75} val="– R$ 3.773" valKind="r" />
              <DreRow label="Faturamento líquido" strong fill="#E8714A" fillW={88} fillOpacity={.45} val="R$ 27.667" />
              <DreRow label="CMV (insumos)" fill="#F5A623" fillW={34} fillOpacity={.75} val="– R$ 9.396" valKind="w" />
              <DreRow label="Lucro bruto" strong fill="#3EC882" fillW={66} fillOpacity={.75} val="R$ 18.271" valKind="g" />
              <DreRow label="Folha de pagamento" fill="#5B9BD5" fillW={28} fillOpacity={.55} val="– R$ 7.800" valKind="m" />
              <DreRow label="Aluguel & fixos" fill="#5B9BD5" fillW={15} fillOpacity={.4} val="– R$ 4.100" valKind="m" />
              <DreRow label="Outras despesas" fill="#5B9BD5" fillW={7} fillOpacity={.3} val="– R$ 890" valKind="m" />
              <div style={{ marginTop: 4, paddingTop: 12, borderTop: "1px solid #3A3D42" }}>
                <DreRow label="Lucro operacional" strong large fill="#3EC882" fillW={19} val="R$ 5.481" valKind="g" last />
              </div>
              <div style={s.dreFooter}>
                Margem operacional: <span style={{ fontFamily: "'Courier New',monospace", color: "#3EC882" }}>17,4%</span>
                &nbsp;·&nbsp;CMV sobre líquido: <span style={{ fontFamily: "'Courier New',monospace", color: "#F5A623" }}>34,0%</span>
              </div>
            </div>
          </div>

          {/* Bottom row */}
          <div style={s.botRow}>
            {/* Produtos */}
            <div style={s.card}>
              <div style={s.cardHead}>
                <div style={s.cardTitle}>Produtos — CMV real</div>
                <div style={s.cardTag}>Este mês</div>
              </div>
              <div style={s.prodHead}>
                <span style={s.prodTh} /><span style={s.prodTh}>Produto</span>
                <span style={{ ...s.prodTh, textAlign: "right", paddingRight: 8 }}>Margem</span>
                <span style={{ ...s.prodTh, textAlign: "center" }}>CMV</span>
              </div>
              <ProdRow rank="1" name="Espresso duplo" margin="R$ 6,20" cmv="18,4%" kind="g" />
              <ProdRow rank="2" name="Croissant de amêndoa" margin="R$ 8,40" cmv="24,1%" kind="g" />
              <ProdRow rank="3" name="Latte 300ml" margin="R$ 4,90" cmv="29,7%" kind="w" />
              <ProdRow rank="4" name="Flat white" margin="R$ 4,10" cmv="31,2%" kind="w" />
              <ProdRow rank="5" name="Cappuccino 200ml ⚠" margin="R$ 3,80" cmv="33,8%" kind="d" highlight />
              <ProdRow rank="6" name="Cold brew 300ml" margin="R$ 9,60" cmv="22,3%" kind="g" />
            </div>

            {/* Fechamento */}
            <div style={s.card}>
              <div style={s.cardHead}>
                <div style={s.cardTitle}>Fechar o dia</div>
                <div style={{ fontFamily: "'Courier New',monospace", fontSize: 10, color: "#7C7972" }}>Dom, 15 jun</div>
              </div>
              <div style={s.fechaLbl}>Faturamento total</div>
              <div style={s.fechaInput}>
                <span style={{ color: "#7C7972", fontSize: 11 }}>R$</span>
                <span>1.840<span style={s.cursor} /></span>
              </div>
              <div style={s.fechaLbl}>Nº de atendimentos</div>
              <div style={s.fechaInput}>
                <span>64</span>
                <span style={{ fontSize: 10, color: "#7C7972" }}>clientes</span>
              </div>
              <div style={s.fechaLbl}>Formas de pagamento</div>
              <div style={{ display: "flex", gap: 5, marginBottom: 11 }}>
                {["PIX", "Débito", "Crédito", "Dinheiro"].map((p, i) => (
                  <div key={p} style={i < 2 ? s.chipSel : s.chip}>{p}</div>
                ))}
              </div>
              <div style={s.fechaLbl}>Observação</div>
              <div style={{ ...s.fechaInput, fontFamily: "'Manrope',system-ui,sans-serif", fontSize: 11.5, color: "rgba(242,240,233,.35)" }}>
                Evento especial de Sunday brunch…
              </div>
              <button style={s.submitBtn}>✓ Fechar o dia</button>
            </div>

            {/* Estela */}
            <div style={{ ...s.card, display: "flex", flexDirection: "column", width: 280, flexShrink: 0 }}>
              <div style={s.estelaHead}>
                <div style={s.estelaAv}>Estela</div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600 }}>Estela</div>
                  <div style={{ fontSize: 10, color: "#7C7972" }}>Análise · semana 24</div>
                </div>
                <div style={s.estelaPulse} />
              </div>
              <div style={s.estelaWarn}>
                <div style={s.estelaWarnLbl}>⚠ Atenção</div>
                O cappuccino 200ml está com CMV em 33,8% — 2,8 pp acima da meta. Impacto: <strong style={{ color: "#F2F0E9" }}>R$ 142/semana.</strong>
              </div>
              <div style={s.estelaRec}>
                <div style={s.estelaRecLbl}>✓ Recomendação</div>
                Ajustar para 140ml pode trazer o CMV a 30,4% e recuperar margem imediatamente.
              </div>
              <div style={s.sumLbl}>Semana em resumo</div>
              <SumRow label="Faturamento semanal" val="R$ 12.840" />
              <SumRow label="vs. semana anterior" val="+14%" green />
              <SumRow label="Melhor dia" val="Sex · R$ 2.340" />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

/* ─── Sub-components ────────────────────────────────────────────────────────── */

function NavItem({ icon, label, active }: { icon: string; label: string; active?: boolean }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 9, padding: "8px 18px",
      fontSize: 12.5, color: active ? "#F2F0E9" : "rgba(242,240,233,.45)",
      borderLeft: active ? "2px solid #E8714A" : "2px solid transparent",
      background: active ? "rgba(232,113,74,.09)" : "transparent",
      fontFamily: "'Manrope',system-ui,sans-serif",
    }}>
      <NavSvg icon={icon} />
      {label}
    </div>
  );
}

function NavSvg({ icon }: { icon: string }) {
  const icons: Record<string, React.ReactNode> = {
    grid: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>,
    dollar: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
    coffee: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 9h13a3 3 0 0 1 0 6h-1"/><path d="M4 9v6a4 4 0 0 0 4 4h4a4 4 0 0 0 4-4V9"/></svg>,
    chart: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 3v18h18"/><path d="M7 16l4-8 4 6 2-4"/></svg>,
    clock: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>,
    chat: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>,
    bars: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>,
  };
  return <>{icons[icon]}</>;
}

function CalIcon() {
  return <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>;
}

function KpiCard({ color, label, value, delta, deltaKind, sub, progress }: {
  color: string; label: string; value: string;
  delta?: string; deltaKind?: "up" | "warn"; sub?: string; progress?: number;
}) {
  const deltaColor = deltaKind === "up" ? "#3EC882" : "#F5A623";
  const deltaBg = deltaKind === "up" ? "rgba(62,200,130,.18)" : "rgba(245,166,35,.15)";
  return (
    <div style={s.kpiCard}>
      <div style={{ ...s.kpiTopLine, background: color, boxShadow: color !== "#3A3D42" ? `0 0 8px ${color}99` : undefined }} />
      <div style={s.kpiLabel}>{label}</div>
      <div style={s.kpiValue}>{value}</div>
      {delta && (
        <div style={{ display: "flex", alignItems: "center", gap: 7, marginTop: 6 }}>
          <span style={{ ...s.kpiDelta, background: deltaBg, color: deltaColor }}>▲ {delta}</span>
          <span style={s.kpiSub}>{sub}</span>
        </div>
      )}
      {progress !== undefined && (
        <div style={{ marginTop: 7 }}>
          <div style={s.progTrack}>
            <div style={{
              ...s.progFill,
              width: `${progress}%`,
              background: "linear-gradient(90deg,#E8714A,#F5A623)",
              boxShadow: "0 0 10px rgba(232,113,74,.55), 0 0 22px rgba(232,113,74,.18)",
            }} />
          </div>
          <div style={s.progMeta}>
            <span style={{ color: "#F2F0E9" }}>R$ 31.440</span>
            <span>de R$ 50.000</span>
          </div>
        </div>
      )}
    </div>
  );
}

const bars = [
  { day: "Seg", h: 68, hc: 26 },
  { day: "Ter", h: 52, hc: 20 },
  { day: "Qua", h: 75, hc: 28 },
  { day: "Qui", h: 88, hc: 33 },
  { day: "Sex", h: 100, hc: 37 },
  { day: "Sáb", h: 80, hc: 30 },
  { day: "Dom", h: 57, hc: 22, today: true },
];

function BarChart() {
  return (
    <div style={{ position: "relative", height: 140, display: "flex", alignItems: "flex-end", gap: 6, paddingBottom: 20 }}>
      {/* grid lines */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 20, pointerEvents: "none", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        {[0,1,2,3].map(i => <div key={i} style={{ height: 1, background: "rgba(58,61,66,.6)" }} />)}
      </div>
      <div style={{ position: "absolute", bottom: 20, left: 0, right: 0, height: 1, background: "#3A3D42" }} />
      {bars.map(({ day, h, hc, today }) => (
        <div key={day} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", position: "relative" }}>
          {today && (
            <div style={{
              fontFamily: "'Courier New',monospace", fontSize: 9, color: "#F2F0E9",
              background: "#34373D", border: "1px solid #3A3D42", borderRadius: 4, padding: "2px 5px",
              position: "absolute", top: -18, whiteSpace: "nowrap",
            }}>R$ 1.840</div>
          )}
          <div style={{ display: "flex", alignItems: "flex-end", gap: 3, height: 120, width: "100%", justifyContent: "center" }}>
            <div style={{
              borderRadius: "3px 3px 0 0", flex: 1, maxWidth: 26, height: `${h}%`,
              background: "#E8714A",
              opacity: today ? 1 : 0.6,
              boxShadow: today
                ? "0 0 12px rgba(232,113,74,.8), 0 0 28px rgba(232,113,74,.35), 0 0 0 1px rgba(232,113,74,.65)"
                : `0 0 ${today ? 12 : 5}px rgba(232,113,74,${today ? .8 : .3}), 0 0 ${today ? 28 : 12}px rgba(232,113,74,${today ? .35 : .1})`,
            }} />
            <div style={{
              borderRadius: "3px 3px 0 0", flex: 1, maxWidth: 20, height: `${hc}%`,
              background: "#F5A623",
              opacity: today ? 0.9 : 0.5,
              boxShadow: `0 0 ${today ? 6 : 3}px rgba(245,166,35,${today ? .55 : .25}), 0 0 ${today ? 16 : 8}px rgba(245,166,35,${today ? .18 : .08})`,
            }} />
          </div>
          <div style={{
            fontFamily: "'Courier New',monospace", fontSize: 9,
            color: today ? "#F2F0E9" : "#7C7972",
            position: "absolute", bottom: 0,
          }}>{today ? "Dom ●" : day}</div>
        </div>
      ))}
    </div>
  );
}

function DlRow({ color, label, pct }: { color: string; label: string; pct: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "rgba(242,240,233,.6)" }}>
      <div style={{ width: 8, height: 8, borderRadius: 2, background: color, flexShrink: 0, boxShadow: `0 0 4px ${color}66` }} />
      {label}
      <span style={{ marginLeft: "auto", fontFamily: "'Courier New',monospace", fontSize: 10, color: "#F2F0E9" }}>{pct}</span>
    </div>
  );
}

function DreRow({ label, strong, large, fill, fillW, fillOpacity = 1, val, valKind, last }: {
  label: string; strong?: boolean; large?: boolean; fill: string;
  fillW: number; fillOpacity?: number; val: string;
  valKind?: "g" | "w" | "r" | "m"; last?: boolean;
}) {
  const valColors: Record<string, string> = { g: "#3EC882", w: "#F5A623", r: "#E05555", m: "#7C7972" };
  const valColor = valKind ? valColors[valKind] : "#F2F0E9";
  const glowColor: Record<string, string> = {
    "#E8714A": "rgba(232,113,74,.5)", "#F5A623": "rgba(245,166,35,.45)",
    "#3EC882": "rgba(62,200,130,.5)", "#E05555": "rgba(224,85,85,.45)", "#5B9BD5": "rgba(91,155,213,.4)",
  };
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 8, padding: "8px 0",
      borderBottom: last ? "none" : "1px solid #3A3D42",
    }}>
      <div style={{ fontSize: large ? 13 : 11.5, color: strong ? "#F2F0E9" : "rgba(242,240,233,.6)", fontWeight: strong ? 600 : 400, flex: 1, fontFamily: "'Manrope',system-ui,sans-serif" }}>
        {label}
      </div>
      <div style={{ width: 56, height: 4, background: "#34373D", borderRadius: 2, overflow: "hidden", flexShrink: 0 }}>
        <div style={{
          height: "100%", borderRadius: 2, width: `${fillW}%`,
          background: fill, opacity: fillOpacity,
          boxShadow: `0 0 5px ${glowColor[fill] ?? "transparent"}, 0 0 12px ${glowColor[fill] ?? "transparent"}`,
        }} />
      </div>
      <div style={{
        fontFamily: "'Courier New',monospace", fontSize: large ? 14 : 12,
        fontWeight: large ? 700 : 400, width: 72, textAlign: "right",
        flexShrink: 0, color: valColor,
        textShadow: valKind === "g" ? "0 0 10px rgba(62,200,130,.45)" : undefined,
      }}>
        {val}
      </div>
    </div>
  );
}

function ProdRow({ rank, name, margin, cmv, kind, highlight }: {
  rank: string; name: string; margin: string; cmv: string; kind: "g" | "w" | "d"; highlight?: boolean;
}) {
  const colors = { g: "#3EC882", w: "#F5A623", d: "#E05555" };
  const bgs = { g: "rgba(62,200,130,.15)", w: "rgba(245,166,35,.15)", d: "rgba(224,85,85,.15)" };
  const glows = { g: "rgba(62,200,130,.15)", w: "rgba(245,166,35,.15)", d: "rgba(224,85,85,.15)" };
  return (
    <div style={{
      display: "grid", gridTemplateColumns: "16px 1fr 60px 52px",
      alignItems: "center", padding: highlight ? "6px 0" : "8px 0",
      borderBottom: "1px solid rgba(58,61,66,.5)",
      background: highlight ? "rgba(224,85,85,.06)" : undefined,
      borderRadius: highlight ? 6 : undefined,
    }}>
      <span style={{ fontFamily: "'Courier New',monospace", fontSize: 9, color: "#7C7972" }}>{rank}</span>
      <span style={{ fontSize: 12, color: "#F2F0E9", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontFamily: "'Manrope',system-ui,sans-serif" }}>{name}</span>
      <span style={{ fontFamily: "'Courier New',monospace", fontSize: 11, textAlign: "right", paddingRight: 8, color: colors[kind] }}>{margin}</span>
      <span style={{
        fontFamily: "'Courier New',monospace", fontSize: 9, padding: "2px 6px", borderRadius: 4, textAlign: "center",
        background: bgs[kind], color: colors[kind], boxShadow: `0 0 6px ${glows[kind]}`,
      }}>{cmv}</span>
    </div>
  );
}

function SumRow({ label, val, green }: { label: string; val: string; green?: boolean }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, marginBottom: 5, fontFamily: "'Manrope',system-ui,sans-serif" }}>
      <span style={{ color: "rgba(242,240,233,.55)" }}>{label}</span>
      <span style={{
        fontFamily: "'Courier New',monospace",
        color: green ? "#3EC882" : "#F2F0E9",
        textShadow: green ? "0 0 8px rgba(62,200,130,.35)" : undefined,
      }}>{val}</span>
    </div>
  );
}

/* ─── Style objects ─────────────────────────────────────────────────────────── */

const s = {
  root: {
    background: "#1F2124", color: "#F2F0E9",
    fontFamily: "'Manrope',system-ui,sans-serif",
    WebkitFontSmoothing: "antialiased" as const,
    display: "flex",
  },
  sidebar: {
    width: 190, flexShrink: 0,
    background: "#2A2D32", borderRight: "1px solid #3A3D42",
    display: "flex" as const, flexDirection: "column" as const, padding: "20px 0 14px",
  },
  logoWrap: { padding: "0 18px 22px", borderBottom: "1px solid #3A3D42", marginBottom: 18 },
  logo: { fontFamily: "'DM Serif Display',Georgia,serif", fontSize: 15, color: "#F2F0E9", lineHeight: 1.1 },
  logoSub: { fontFamily: "'Courier New',monospace", fontSize: 8, color: "#7C7972", letterSpacing: ".12em", textTransform: "uppercase" as const, marginTop: 3 },
  navLabel: { fontFamily: "'Courier New',monospace", fontSize: 8, letterSpacing: ".14em", textTransform: "uppercase" as const, color: "#7C7972", padding: "0 18px 7px" },
  user: { padding: "14px 18px 0", borderTop: "1px solid #3A3D42", display: "flex", alignItems: "center", gap: 9 },
  avatar: { width: 26, height: 26, borderRadius: "50%", background: "#E8714A", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'DM Serif Display',Georgia,serif", fontSize: 9, color: "#F2F0E9", flexShrink: 0 },
  userName: { fontSize: 11, fontWeight: 600 },
  userRole: { fontSize: 9, color: "#7C7972", marginTop: 1 },
  main: { flex: 1, overflow: "auto" as const, display: "flex" as const, flexDirection: "column" as const, minWidth: 0 },
  topbar: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "13px 20px", borderBottom: "1px solid #3A3D42", background: "#1F2124" },
  pageTitle: { fontFamily: "'DM Serif Display',Georgia,serif", fontSize: 17, color: "#F2F0E9", lineHeight: 1 },
  breadcrumb: { fontFamily: "'Courier New',monospace", fontSize: 9, color: "#7C7972", marginTop: 2 },
  topRight: { display: "flex", alignItems: "center", gap: 10 },
  periodPill: { display: "flex", alignItems: "center", gap: 5, background: "#2A2D32", border: "1px solid #3A3D42", borderRadius: 6, padding: "5px 10px", fontFamily: "'Courier New',monospace", fontSize: 10, color: "#F2F0E9" },
  closeBtn: { background: "#E8714A", color: "#fff", border: "none", borderRadius: 6, padding: "6px 12px", fontFamily: "'Manrope',system-ui,sans-serif", fontSize: 11, fontWeight: 600, cursor: "pointer", boxShadow: "0 0 16px rgba(232,113,74,.35)" },
  content: { padding: "16px 20px", display: "flex", flexDirection: "column" as const, gap: 12 },
  kpiStrip: { display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10 },
  kpiCard: { background: "#2A2D32", border: "1px solid #3A3D42", borderRadius: 10, padding: "13px 14px", position: "relative" as const, overflow: "hidden" as const },
  kpiTopLine: { position: "absolute" as const, top: 0, left: 0, right: 0, height: 2 },
  kpiLabel: { fontFamily: "'Courier New',monospace", fontSize: 8, letterSpacing: ".12em", textTransform: "uppercase" as const, color: "#7C7972", marginBottom: 7, marginTop: 4 },
  kpiValue: { fontFamily: "'Courier New',monospace", fontSize: 20, fontWeight: 700, color: "#F2F0E9", lineHeight: 1, letterSpacing: "-.02em" },
  kpiDelta: { display: "inline-flex", alignItems: "center", gap: 3, fontFamily: "'Courier New',monospace", fontSize: 9, padding: "2px 6px", borderRadius: 999 },
  kpiSub: { fontSize: 9, color: "#7C7972" },
  progTrack: { height: 4, background: "#34373D", borderRadius: 999, overflow: "hidden" as const },
  progFill: { height: "100%", borderRadius: 999 },
  progMeta: { display: "flex", justifyContent: "space-between", marginTop: 4, fontFamily: "'Courier New',monospace", fontSize: 9, color: "#7C7972" },
  midRow: { display: "flex", gap: 10 },
  card: { background: "#2A2D32", border: "1px solid #3A3D42", borderRadius: 10, padding: 16, flex: 1, minWidth: 0 },
  cardHead: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 },
  cardTitle: { fontFamily: "'DM Serif Display',Georgia,serif", fontSize: 13, color: "#F2F0E9" },
  cardTag: { fontFamily: "'Courier New',monospace", fontSize: 8, letterSpacing: ".1em", textTransform: "uppercase" as const, color: "#7C7972", background: "#34373D", border: "1px solid #3A3D42", borderRadius: 4, padding: "2px 6px" },
  legend: { display: "flex", gap: 12, marginBottom: 0 },
  legItem: { display: "flex", alignItems: "center", gap: 4, fontSize: 10, color: "#7C7972" },
  legDot: { width: 7, height: 7, borderRadius: 2, flexShrink: 0 },
  donutSection: { borderTop: "1px solid #3A3D42", marginTop: 8, paddingTop: 10 },
  donutLabel: { fontFamily: "'Courier New',monospace", fontSize: 8, letterSpacing: ".1em", textTransform: "uppercase" as const, color: "#7C7972", marginBottom: 7 },
  donutWrap: { display: "flex", alignItems: "center", gap: 12 },
  dreFooter: { marginTop: 8, background: "#34373D", borderRadius: 6, padding: "6px 8px", fontSize: 9.5, color: "rgba(242,240,233,.5)", lineHeight: 1.5, fontFamily: "'Manrope',system-ui,sans-serif" },
  botRow: { display: "flex", gap: 10 },
  prodHead: { display: "grid", gridTemplateColumns: "16px 1fr 60px 52px", paddingBottom: 5, borderBottom: "1px solid #3A3D42", marginBottom: 2 },
  prodTh: { fontFamily: "'Courier New',monospace", fontSize: 8, letterSpacing: ".08em", textTransform: "uppercase" as const, color: "#7C7972" },
  fechaLbl: { fontFamily: "'Courier New',monospace", fontSize: 8, letterSpacing: ".1em", textTransform: "uppercase" as const, color: "#7C7972", marginBottom: 3 },
  fechaInput: { background: "#34373D", border: "1px solid #3A3D42", borderRadius: 6, padding: "6px 10px", fontFamily: "'Courier New',monospace", fontSize: 12, color: "#F2F0E9", width: "100%", display: "flex" as const, alignItems: "center", justifyContent: "space-between", marginBottom: 10 },
  cursor: { width: 1, height: 13, background: "#E8714A", display: "inline-block", boxShadow: "0 0 6px rgba(232,113,74,.8)", animation: "blink 1.1s step-end infinite" },
  chip: { flex: 1, background: "#34373D", border: "1px solid #3A3D42", borderRadius: 6, padding: "5px 3px", textAlign: "center" as const, fontSize: 9.5, color: "rgba(242,240,233,.4)" },
  chipSel: { flex: 1, background: "rgba(232,113,74,.12)", border: "1px solid #E8714A", borderRadius: 6, padding: "5px 3px", textAlign: "center" as const, fontSize: 9.5, color: "#F2F0E9" },
  submitBtn: { width: "100%", background: "#E8714A", border: "none", borderRadius: 6, padding: 9, fontFamily: "'Manrope',system-ui,sans-serif", fontSize: 11.5, fontWeight: 700, color: "#fff", cursor: "pointer", display: "flex" as const, alignItems: "center", justifyContent: "center", gap: 5, marginTop: 3, boxShadow: "0 0 16px rgba(232,113,74,.4), 0 0 32px rgba(232,113,74,.12)" },
  estelaHead: { display: "flex", alignItems: "center", gap: 8, paddingBottom: 10, borderBottom: "1px solid #3A3D42", marginBottom: 10 },
  estelaAv: { width: 28, height: 28, borderRadius: "50%", background: "#E8714A", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'DM Serif Display',Georgia,serif", fontSize: 6.5, color: "#F2F0E9", flexShrink: 0, paddingTop: 1 },
  estelaPulse: { width: 7, height: 7, borderRadius: "50%", background: "#3EC882", marginLeft: "auto", boxShadow: "0 0 0 2px rgba(62,200,130,.25)", flexShrink: 0 },
  estelaWarn: { background: "#34373D", borderLeft: "2px solid #F5A623", borderRadius: "0 6px 6px 0", padding: "8px 10px", fontSize: 10.5, lineHeight: 1.6, color: "rgba(242,240,233,.75)", marginBottom: 9 },
  estelaWarnLbl: { fontFamily: "'Courier New',monospace", fontSize: 8, letterSpacing: ".1em", textTransform: "uppercase" as const, color: "#F5A623", marginBottom: 2, textShadow: "0 0 8px rgba(245,166,35,.4)" },
  estelaRec: { background: "rgba(62,200,130,.07)", border: "1px solid rgba(62,200,130,.22)", borderRadius: 6, padding: "8px 10px", fontSize: 10.5, lineHeight: 1.6, color: "rgba(242,240,233,.7)", marginBottom: 10 },
  estelaRecLbl: { fontFamily: "'Courier New',monospace", fontSize: 8, letterSpacing: ".1em", textTransform: "uppercase" as const, color: "#3EC882", marginBottom: 2 },
  sumLbl: { fontFamily: "'Courier New',monospace", fontSize: 8, letterSpacing: ".1em", textTransform: "uppercase" as const, color: "#7C7972", marginBottom: 6, borderTop: "1px solid #3A3D42", paddingTop: 10 },
} as const;
