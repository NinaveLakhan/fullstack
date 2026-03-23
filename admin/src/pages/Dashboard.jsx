
import { useEffect, useMemo, useRef, useState } from "react";
import { FiBox, FiShoppingCart, FiClock } from "react-icons/fi";
import { FaRupeeSign } from "react-icons/fa";
import StatCard from "../components/dashboard/StatCard";
import RevenueChart from "../components/dashboard/RevenueChart";
import { fetchAdminDashboard } from "../services/admin.service";

// ─── hook: mirrors your navbar toggle in real time ───────────────────────────
function useTheme() {
  const read = () =>
    document.documentElement.classList.contains("dark") ||
    document.documentElement.getAttribute("data-theme") === "dark" ||
    document.body?.getAttribute("data-theme") === "dark";

  const [dark, setDark] = useState(read);

  useEffect(() => {
    const obs = new MutationObserver(() => setDark(read()));
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme"],
    });
    if (document.body)
      obs.observe(document.body, {
        attributes: true,
        attributeFilter: ["data-theme"],
      });
    return () => obs.disconnect();
  }, []);

  return dark; // true → dark, false → light
}

// ─── design tokens ────────────────────────────────────────────────────────────
const TOKENS = {
  dark: {
    pageBg:       "#07090f",
    surface:      "rgba(255,255,255,0.035)",
    surfaceHov:   "rgba(255,255,255,0.065)",
    border:       "rgba(255,255,255,0.08)",
    textPri:      "#f1f5f9",
    textSec:      "#94a3b8",
    textMut:      "#475569",
    orb1:         "rgba(99,102,241,0.12)",
    orb2:         "rgba(20,184,166,0.09)",
    gridLine:     "rgba(255,255,255,0.055)",
    tooltipBg:    "rgba(7,9,15,0.96)",
    cardShadow:   "0 2px 14px rgba(0,0,0,0.35)",
    cardShadowHov:"0 22px 52px rgba(0,0,0,0.5)",
  },
  light: {
    pageBg:       "#eef2f7",
    surface:      "#ffffff",
    surfaceHov:   "#f5f8fc",
    border:       "rgba(0,0,0,0.08)",
    textPri:      "#0f172a",
    textSec:      "#475569",
    textMut:      "#94a3b8",
    orb1:         "rgba(99,102,241,0.08)",
    orb2:         "rgba(20,184,166,0.07)",
    gridLine:     "rgba(0,0,0,0.07)",
    tooltipBg:    "rgba(15,23,42,0.92)",
    cardShadow:   "0 2px 14px rgba(0,0,0,0.07)",
    cardShadowHov:"0 22px 52px rgba(0,0,0,0.13)",
  },
};

const ACC = {
  products: "#6366f1",
  orders:   "#14b8a6",
  pending:  "#f59e0b",
  revenue:  "#10b981",
};

// ─── AnimatedCounter ──────────────────────────────────────────────────────────
function AnimatedCounter({ target, prefix = "", duration = 1500 }) {
  const [val, setVal] = useState(0);
  const raf  = useRef(null);
  const t0   = useRef(null);

  useEffect(() => {
    if (!target) { setVal(0); return; }
    cancelAnimationFrame(raf.current);
    t0.current = null;
    const tick = (ts) => {
      if (!t0.current) t0.current = ts;
      const p    = Math.min((ts - t0.current) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 4);   // ease-out-quart
      setVal(Math.round(ease * target));
      if (p < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [target, duration]);

  return <>{prefix}{val.toLocaleString("en-IN")}</>;
}

// ─── DashStatCard ─────────────────────────────────────────────────────────────
function DashStatCard({ title, value, icon, accent, delay, tk }) {
  const [show,  setShow]  = useState(false);
  const [hover, setHover] = useState(false);

  const isRevenue = title === "Total Revenue";
  const numeric   = isRevenue
    ? parseFloat(String(value).replace(/[^0-9.]/g, "")) || 0
    : Number(value) || 0;

  useEffect(() => {
    const id = setTimeout(() => setShow(true), delay);
    return () => clearTimeout(id);
  }, [delay]);

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        position: "relative",
        background: tk.surface,
        border: `1px solid ${hover ? accent + "66" : tk.border}`,
        borderRadius: 18,
        padding: "22px 24px",
        overflow: "hidden",
        cursor: "default",
        boxShadow: hover ? `${tk.cardShadowHov}, 0 0 0 1px ${accent}33` : tk.cardShadow,
        transform: show
          ? hover ? "translateY(-5px) scale(1.015)" : "translateY(0) scale(1)"
          : "translateY(20px) scale(0.97)",
        opacity: show ? 1 : 0,
        transition: [
          "transform .42s cubic-bezier(.23,1,.32,1)",
          "box-shadow .42s ease",
          "border-color .3s ease",
          "opacity .5s ease",
          "background .35s ease",
        ].join(", "),
      }}
    >
      {/* glow blob */}
      <div style={{
        position: "absolute", top: -40, right: -40,
        width: 120, height: 120, borderRadius: "50%",
        background: accent, filter: "blur(52px)",
        opacity: hover ? 0.2 : 0.08,
        transition: "opacity .4s ease",
        pointerEvents: "none",
      }} />

      {/* icon chip */}
      <div style={{
        width: 42, height: 42, borderRadius: 11,
        background: accent + "1e",
        border: `1px solid ${accent}44`,
        display: "flex", alignItems: "center", justifyContent: "center",
        color: accent, fontSize: 18, marginBottom: 18,
        transform: hover ? "rotate(-10deg) scale(1.12)" : "none",
        transition: "transform .3s ease",
      }}>
        {icon}
      </div>

      {/* label */}
      <div style={{
        fontSize: 11, fontWeight: 600, letterSpacing: ".07em",
        textTransform: "uppercase", color: tk.textSec, marginBottom: 6,
        transition: "color .3s ease",
      }}>{title}</div>

      {/* value */}
      <div style={{
        fontSize: 30, fontWeight: 700, lineHeight: 1,
        color: tk.textPri,
        fontFamily: "'DM Mono', monospace",
        transition: "color .3s ease",
      }}>
        {show ? <AnimatedCounter target={numeric} prefix={isRevenue ? "₹" : ""} /> : "0"}
      </div>

      {/* bottom sweep */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, height: 2,
        background: `linear-gradient(90deg, ${accent}, transparent)`,
        width: hover ? "100%" : "0%",
        transition: "width .5s cubic-bezier(.23,1,.32,1)",
        borderRadius: "0 0 0 18px",
      }} />
    </div>
  );
}

// ─── DashRevenueChart ─────────────────────────────────────────────────────────
function DashRevenueChart({ data, tk }) {
  const [show, setShow] = useState(false);
  const [hIdx, setHIdx] = useState(null);
  const accent = ACC.revenue;

  useEffect(() => {
    const id = setTimeout(() => setShow(true), 300);
    return () => clearTimeout(id);
  }, []);

  const W = 620, H = 190;
  const P = { t: 24, b: 32, l: 14, r: 14 };
  const cW = W - P.l - P.r, cH = H - P.t - P.b;
  const maxR = useMemo(() => Math.max(...data.map(d => d.revenue), 1), [data]);
  const n = data.length;

  const xs = data.map((_, i) => P.l + (n < 2 ? cW / 2 : (i / (n - 1)) * cW));
  const ys = data.map(d   => P.t + cH - (d.revenue / maxR) * cH);

  const line = xs.map((x, i) => `${i === 0 ? "M" : "L"}${x},${ys[i]}`).join(" ");
  const area = n ? `${line} L${xs[n-1]},${P.t+cH} L${xs[0]},${P.t+cH}Z` : "";

  return (
    <div style={{
      background: tk.surface,
      border: `1px solid ${tk.border}`,
      borderRadius: 18, padding: 24,
      boxShadow: tk.cardShadow,
      opacity: show ? 1 : 0,
      transform: show ? "none" : "translateY(18px)",
      transition: [
        "opacity .55s ease .1s",
        "transform .55s cubic-bezier(.23,1,.32,1) .1s",
        "background .35s ease",
        "border-color .35s ease",
        "box-shadow .35s ease",
      ].join(", "),
    }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 22 }}>
        <div>
          <div style={{ fontSize: 16, fontWeight: 700, color: tk.textPri, transition: "color .3s ease" }}>
            Revenue Overview
          </div>
          <div style={{ fontSize: 13, color: tk.textMut, marginTop: 3, transition: "color .3s ease" }}>
            Monthly performance
          </div>
        </div>
        <span style={{
          fontSize: 12, fontWeight: 600, color: accent,
          background: accent + "1a", border: `1px solid ${accent}33`,
          borderRadius: 20, padding: "4px 12px",
        }}>{n} months</span>
      </div>

      {n === 0 ? (
        <div style={{ textAlign: "center", color: tk.textMut, padding: "44px 0", fontSize: 14 }}>
          No revenue data available
        </div>
      ) : (
        <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: "auto", overflow: "visible", display: "block" }}>
          <defs>
            <linearGradient id="rg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"   stopColor={accent} stopOpacity=".32" />
              <stop offset="100%" stopColor={accent} stopOpacity="0"  />
            </linearGradient>
            <filter id="gl">
              <feGaussianBlur stdDeviation="3" result="b"/>
              <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
            <clipPath id="cc">
              <rect x={P.l} y={P.t} width={cW} height={cH} />
            </clipPath>
          </defs>

          {[0, .25, .5, .75, 1].map(t => (
            <line key={t}
              x1={P.l} y1={P.t + cH - t*cH}
              x2={W - P.r} y2={P.t + cH - t*cH}
              stroke={tk.gridLine} strokeWidth="1" />
          ))}

          <path d={area} fill="url(#rg)" clipPath="url(#cc)" />
          <path d={line} fill="none" stroke={accent} strokeWidth="2.5"
            strokeLinecap="round" strokeLinejoin="round"
            filter="url(#gl)" clipPath="url(#cc)" />

          {xs.map((x, i) => (
            <g key={i} onMouseEnter={() => setHIdx(i)} onMouseLeave={() => setHIdx(null)}>
              <circle cx={x} cy={ys[i]} r="14" fill="transparent" style={{ cursor: "pointer" }} />
              <circle cx={x} cy={ys[i]} r={hIdx === i ? 6 : 4}
                fill={hIdx === i ? accent : tk.surface}
                stroke={accent} strokeWidth="2.5"
                style={{ transition: "r .18s ease" }}
              />
              {hIdx === i && (
                <g>
                  <rect x={x-44} y={ys[i]-40} width={88} height={28} rx={7}
                    fill={tk.tooltipBg} stroke={accent + "55"} strokeWidth="1" />
                  <text x={x} y={ys[i]-21} textAnchor="middle"
                    fill={accent} fontSize="12" fontWeight="700"
                    fontFamily="DM Mono, monospace">
                    ₹{data[i].revenue.toLocaleString("en-IN")}
                  </text>
                </g>
              )}
            </g>
          ))}

          {xs.map((x, i) => (
            <text key={i} x={x} y={H-5} textAnchor="middle"
              fill={tk.textMut} fontSize="11" fontFamily="Sora, sans-serif">
              {data[i].month}
            </text>
          ))}
        </svg>
      )}
    </div>
  );
}

// ─── StatusBadge ──────────────────────────────────────────────────────────────
const STATUS_MAP = {
  pending:    { c:"#f59e0b", bg:"rgba(245,158,11,.13)",  bo:"rgba(245,158,11,.32)"  },
  delivered:  { c:"#10b981", bg:"rgba(16,185,129,.13)",  bo:"rgba(16,185,129,.32)"  },
  cancelled:  { c:"#ef4444", bg:"rgba(239,68,68,.13)",   bo:"rgba(239,68,68,.32)"   },
  processing: { c:"#6366f1", bg:"rgba(99,102,241,.13)",  bo:"rgba(99,102,241,.32)"  },
};
function StatusBadge({ status }) {
  const s = STATUS_MAP[status?.toLowerCase()] || STATUS_MAP.pending;
  return (
    <span style={{
      color: s.c, background: s.bg, border: `1px solid ${s.bo}`,
      borderRadius: 20, padding: "3px 11px",
      fontSize: 11, fontWeight: 600,
      textTransform: "capitalize", letterSpacing: ".03em",
    }}>{status}</span>
  );
}

// ─── OrderRow ─────────────────────────────────────────────────────────────────
function OrderRow({ order, index, tk }) {
  const [show,  setShow]  = useState(false);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setShow(true), 620 + index * 65);
    return () => clearTimeout(id);
  }, [index]);

  const cell = {
    padding: "13px 22px",
    borderBottom: `1px solid ${tk.border}`,
    transition: "color .3s ease, border-color .3s ease",
  };

  return (
    <tr
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: hover ? tk.surfaceHov : "transparent",
        opacity: show ? 1 : 0,
        transform: show ? "translateX(0)" : "translateX(-10px)",
        transition: "opacity .38s ease, transform .38s ease, background .2s ease",
      }}
    >
      <td style={{ ...cell, color: ACC.orders, fontFamily: "'DM Mono',monospace", fontSize: 13 }}>
        #{String(order._id || "------").slice(-6)}
      </td>
      <td style={{ ...cell, color: tk.textPri }}>
        {order.user?.name || order.customerName || "—"}
      </td>
      <td style={{ ...cell, color: tk.textPri, fontWeight: 600, fontFamily: "'DM Mono',monospace" }}>
        ₹{(order.totalAmount || 0).toLocaleString("en-IN")}
      </td>
      <td style={cell}><StatusBadge status={order.status} /></td>
      <td style={{ ...cell, color: tk.textMut, fontSize: 13, whiteSpace: "nowrap" }}>
        {order.createdAt
          ? new Date(order.createdAt).toLocaleDateString("en-IN", { day:"2-digit", month:"short", year:"numeric" })
          : "—"}
      </td>
    </tr>
  );
}

// ─── DashRecentOrders ─────────────────────────────────────────────────────────
function DashRecentOrders({ orders, tk }) {
  const [show, setShow] = useState(false);
  useEffect(() => { const id = setTimeout(() => setShow(true), 480); return () => clearTimeout(id); }, []);

  const TH = {
    padding: "11px 22px", fontSize: 11, fontWeight: 600,
    letterSpacing: ".07em", textTransform: "uppercase",
    color: tk.textMut, borderBottom: `1px solid ${tk.border}`,
    whiteSpace: "nowrap", transition: "color .3s ease, border-color .3s ease",
  };

  return (
    <div style={{
      background: tk.surface,
      border: `1px solid ${tk.border}`,
      borderRadius: 18, overflow: "hidden",
      boxShadow: tk.cardShadow,
      opacity: show ? 1 : 0,
      transform: show ? "none" : "translateY(18px)",
      transition: [
        "opacity .55s ease .22s",
        "transform .55s cubic-bezier(.23,1,.32,1) .22s",
        "background .35s ease",
        "border-color .35s ease",
        "box-shadow .35s ease",
      ].join(", "),
    }}>
      <div style={{
        padding: "18px 22px",
        borderBottom: `1px solid ${tk.border}`,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        transition: "border-color .3s ease",
      }}>
        <div style={{ fontSize: 16, fontWeight: 700, color: tk.textPri, transition: "color .3s ease" }}>
          Recent Orders
        </div>
        <div style={{ fontSize: 12, color: tk.textMut, transition: "color .3s ease" }}>
          {orders.length} entries
        </div>
      </div>

      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <thead>
            <tr>{["Order ID","Customer","Amount","Status","Date"].map(h => <th key={h} style={TH}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {orders.length === 0
              ? <tr><td colSpan={5} style={{ padding: "44px 22px", textAlign: "center", color: tk.textMut }}>No orders found</td></tr>
              : orders.map((o, i) => <OrderRow key={o._id || i} order={o} index={i} tk={tk} />)
            }
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── CARD CONFIG ──────────────────────────────────────────────────────────────
const CARDS = [
  { title: "Total Products", key: "totalProducts",  icon: <FiBox />,          accent: ACC.products },
  { title: "Total Orders",   key: "totalOrders",    icon: <FiShoppingCart />, accent: ACC.orders   },
  { title: "Pending Orders", key: "pendingOrders",  icon: <FiClock />,        accent: ACC.pending  },
  { title: "Total Revenue",  key: "totalRevenue",   icon: <FaRupeeSign />,   accent: ACC.revenue  },
];

// ─── DASHBOARD ── main export (logic 100% original) ──────────────────────────
export default function Dashboard() {
  // ── original state & logic (completely unchanged) ────────────────
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    pendingOrders: 0,
    totalRevenue: 0,
  });
  const [recentOrders,   setRecentOrders]   = useState([]);
  const [revenueByMonth, setRevenueByMonth] = useState({});

  useEffect(() => {
    const run = async () => {
      try {
        const data = await fetchAdminDashboard();
        setStats(data.stats || {});
        setRecentOrders(data.recentOrders || []);
        setRevenueByMonth(data.revenueByMonth || {});
      } catch {
        setStats({ totalProducts: 0, totalOrders: 0, pendingOrders: 0, totalRevenue: 0 });
        setRecentOrders([]);
        setRevenueByMonth({});
      }
    };
    run();
  }, []);

  const chartData = useMemo(() => {
    const months = Object.keys(revenueByMonth).sort();
    return months.map(m => ({ month: m, revenue: revenueByMonth[m] }));
  }, [revenueByMonth]);
  // ── end original logic ───────────────────────────────────────────

  // Theme — the only new thing added: reads your navbar's toggle automatically
  const isDark = useTheme();
  const tk     = isDark ? TOKENS.dark : TOKENS.light;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Sora:wght@400;500;600;700&display=swap');
        @keyframes _d_fadein {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: none; }
        }
      `}</style>

      <div style={{
        minHeight: "100%",
        background: tk.pageBg,
        padding: "28px 24px 52px",
        position: "relative",
        overflow: "hidden",
        fontFamily: "'Sora', sans-serif",
        transition: "background .35s ease",
      }}>
        {/* ambient orbs */}
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0 }}>
          <div style={{ position:"absolute", top:"-12%", left:"-8%", width:520, height:520, borderRadius:"50%",
            background:`radial-gradient(circle, ${tk.orb1} 0%, transparent 68%)`,
            transition:"background .35s ease" }} />
          <div style={{ position:"absolute", bottom:"-10%", right:"-8%", width:580, height:580, borderRadius:"50%",
            background:`radial-gradient(circle, ${tk.orb2} 0%, transparent 68%)`,
            transition:"background .35s ease" }} />
        </div>

        <div style={{ position: "relative", zIndex: 1, maxWidth: 1280, margin: "0 auto" }}>

          {/* page header */}
          <div style={{ marginBottom: 28, animation: "_d_fadein .45s ease forwards" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{
                width: 3, height: 28, borderRadius: 2,
                background: `linear-gradient(180deg, ${ACC.products}, ${ACC.orders})`,
              }} />
              <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: tk.textPri, transition: "color .3s ease" }}>
                Admin Dashboard
              </h1>
            </div>
            <p style={{ marginTop: 5, marginLeft: 15, fontSize: 13, color: tk.textMut, transition: "color .3s ease" }}>
              {new Date().toLocaleDateString("en-IN", { weekday:"long", day:"2-digit", month:"long", year:"numeric" })}
            </p>
          </div>

          {/* stat cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4" style={{ marginBottom: 20 }}>
            {CARDS.map((c, i) => (
              <DashStatCard
                key={c.key}
                title={c.title}
                value={stats[c.key] || 0}
                icon={c.icon}
                accent={c.accent}
                delay={i * 90}
                tk={tk}
              />
            ))}
          </div>

          {/* revenue chart */}
          <div style={{ marginBottom: 20 }}>
            <DashRevenueChart data={chartData} tk={tk} />
          </div>

          {/* recent orders removed */}
        </div>
      </div>
    </>
  );
}
