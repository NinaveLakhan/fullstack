import { useEffect, useState } from "react";
import { fetchProducts } from "../services/admin.service";
import Loader from "../components/common/Loader";
import Pagination from "../components/common/Pagination";
import useDebounce from "../hooks/useDebounce";

// ─── Theme hook (identical to Dashboard) ─────────────────────────────────────
function useTheme() {
  const read = () =>
    document.documentElement.classList.contains("dark") ||
    document.documentElement.getAttribute("data-theme") === "dark" ||
    document.body?.getAttribute("data-theme") === "dark";

  const [dark, setDark] = useState(read);

  useEffect(() => {
    const obs = new MutationObserver(() => setDark(read()));
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme"] });
    if (document.body)
      obs.observe(document.body, { attributes: true, attributeFilter: ["data-theme"] });
    return () => obs.disconnect();
  }, []);

  return dark;
}

// ─── Design tokens ────────────────────────────────────────────────────────────
const TOKENS = {
  dark: {
    pageBg:      "#07090f",
    surface:     "rgba(255,255,255,0.035)",
    surfaceHov:  "rgba(255,255,255,0.06)",
    border:      "rgba(255,255,255,0.08)",
    borderHov:   "rgba(255,255,255,0.18)",
    textPri:     "#f1f5f9",
    textSec:     "#94a3b8",
    textMut:     "#475569",
    inputBg:     "rgba(255,255,255,0.05)",
    inputBorder: "rgba(255,255,255,0.1)",
    inputFocus:  "rgba(99,102,241,0.5)",
    cardShadow:  "0 2px 16px rgba(0,0,0,0.4)",
    rowHov:      "rgba(255,255,255,0.04)",
    imgBorder:   "rgba(255,255,255,0.1)",
    skeletonBg:  "rgba(255,255,255,0.06)",
    orb1:        "rgba(99,102,241,0.1)",
    orb2:        "rgba(20,184,166,0.08)",
    badgeActive: { c:"#10b981", bg:"rgba(16,185,129,.13)", bo:"rgba(16,185,129,.32)" },
    badgeInact:  { c:"#ef4444", bg:"rgba(239,68,68,.13)",  bo:"rgba(239,68,68,.32)"  },
    tooltipBg:   "rgba(7,9,15,0.96)",
  },
  light: {
    pageBg:      "#eef2f7",
    surface:     "#ffffff",
    surfaceHov:  "#f5f8fc",
    border:      "rgba(0,0,0,0.08)",
    borderHov:   "rgba(0,0,0,0.2)",
    textPri:     "#0f172a",
    textSec:     "#475569",
    textMut:     "#94a3b8",
    inputBg:     "#ffffff",
    inputBorder: "rgba(0,0,0,0.12)",
    inputFocus:  "rgba(99,102,241,0.45)",
    cardShadow:  "0 2px 16px rgba(0,0,0,0.07)",
    rowHov:      "rgba(0,0,0,0.025)",
    imgBorder:   "rgba(0,0,0,0.1)",
    skeletonBg:  "rgba(0,0,0,0.07)",
    orb1:        "rgba(99,102,241,0.07)",
    orb2:        "rgba(20,184,166,0.06)",
    badgeActive: { c:"#059669", bg:"rgba(5,150,105,.1)",   bo:"rgba(5,150,105,.28)"  },
    badgeInact:  { c:"#dc2626", bg:"rgba(220,38,38,.1)",   bo:"rgba(220,38,38,.28)"  },
    tooltipBg:   "rgba(15,23,42,0.92)",
  },
};

const ACCENT = "#6366f1";

// ─── SearchBar ────────────────────────────────────────────────────────────────
function SearchBar({ value, onChange, tk }) {
  const [focus, setFocus] = useState(false);
  return (
    <div style={{ position: "relative", width: 260 }}>
      {/* search icon */}
      <svg style={{
        position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)",
        color: focus ? ACCENT : tk.textMut, transition: "color .2s ease", pointerEvents: "none",
      }} width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
      </svg>
      <input
        value={value}
        onChange={onChange}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        placeholder="Search by title…"
        style={{
          width: "100%",
          background: tk.inputBg,
          border: `1.5px solid ${focus ? ACCENT : tk.inputBorder}`,
          borderRadius: 10,
          padding: "9px 12px 9px 34px",
          fontSize: 13,
          color: tk.textPri,
          outline: "none",
          fontFamily: "'Sora', sans-serif",
          boxShadow: focus ? `0 0 0 3px ${tk.inputFocus}` : "none",
          transition: "border-color .25s ease, box-shadow .25s ease, background .3s ease, color .3s ease",
        }}
      />
      {value && (
        <button
          onClick={() => onChange({ target: { value: "" } })}
          style={{
            position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)",
            background: "none", border: "none", cursor: "pointer",
            color: tk.textMut, fontSize: 16, lineHeight: 1, padding: 0,
            transition: "color .2s ease",
          }}
        >×</button>
      )}
    </div>
  );
}

// ─── ActiveBadge ─────────────────────────────────────────────────────────────
function ActiveBadge({ active, tk }) {
  const s = active ? tk.badgeActive : tk.badgeInact;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 5,
      color: s.c, background: s.bg, border: `1px solid ${s.bo}`,
      borderRadius: 20, padding: "3px 10px",
      fontSize: 11, fontWeight: 600, letterSpacing: ".03em",
      whiteSpace: "nowrap",
    }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: s.c, display: "inline-block" }} />
      {active ? "Active" : "Inactive"}
    </span>
  );
}

// ─── Stock indicator ──────────────────────────────────────────────────────────
function StockCell({ stock, tk }) {
  const low  = stock < 10;
  const zero = stock === 0;
  const color = zero ? "#ef4444" : low ? "#f59e0b" : tk.textPri;
  return (
    <span style={{ color, fontFamily: "'DM Mono', monospace", fontSize: 13, fontWeight: 600 }}>
      {stock}
    </span>
  );
}

// ─── ProductRow ───────────────────────────────────────────────────────────────
function ProductRow({ product: p, index, tk }) {
  const [show,  setShow]  = useState(false);
  const [hover, setHover] = useState(false);
  const [imgErr, setImgErr] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setShow(true), 80 + index * 55);
    return () => clearTimeout(id);
  }, [index]);

  const cell = {
    padding: "14px 18px",
    borderBottom: `1px solid ${tk.border}`,
    color: tk.textPri,
    fontSize: 13,
    transition: "color .3s ease, border-color .3s ease",
    verticalAlign: "middle",
  };

  const imgUrl = p.images?.[0]?.url || "";

  return (
    <tr
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: hover ? tk.rowHov : "transparent",
        opacity:    show ? 1 : 0,
        transform:  show ? "translateY(0)" : "translateY(10px)",
        transition: "opacity .4s ease, transform .4s ease, background .2s ease",
      }}
    >
      {/* image */}
      <td style={{ ...cell, width: 64 }}>
        <div style={{
          width: 46, height: 46, borderRadius: 10, overflow: "hidden",
          border: `1px solid ${hover ? ACCENT + "55" : tk.imgBorder}`,
          background: tk.skeletonBg, flexShrink: 0,
          transition: "border-color .25s ease, transform .25s ease",
          transform: hover ? "scale(1.08)" : "scale(1)",
          boxShadow: hover ? `0 4px 14px rgba(0,0,0,.25)` : "none",
        }}>
          {imgUrl && !imgErr ? (
            <img
              src={imgUrl}
              alt={p.title}
              onError={() => setImgErr(true)}
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
          ) : (
            <div style={{ width:"100%", height:"100%", display:"flex", alignItems:"center", justifyContent:"center", color: tk.textMut }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/>
                <polyline points="21 15 16 10 5 21"/>
              </svg>
            </div>
          )}
        </div>
      </td>

      {/* title */}
      <td style={{ ...cell, maxWidth: 200 }}>
        <div style={{ fontWeight: 600, color: tk.textPri, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: 190 }}>
          {p.title}
        </div>
      </td>

      {/* category */}
      <td style={cell}>
        {p.category ? (
          <span style={{
            background: ACCENT + "15", border: `1px solid ${ACCENT}33`,
            color: ACCENT, borderRadius: 6, padding: "2px 8px",
            fontSize: 11, fontWeight: 600, whiteSpace: "nowrap",
          }}>{p.category}</span>
        ) : (
          <span style={{ color: tk.textMut }}>—</span>
        )}
      </td>

      {/* price */}
      <td style={{ ...cell, fontFamily: "'DM Mono', monospace", fontWeight: 700, color: "#10b981", fontSize: 13 }}>
        ₹{Number(p.price).toLocaleString("en-IN")}
      </td>

      {/* stock */}
      <td style={cell}><StockCell stock={p.stock} tk={tk} /></td>

      {/* active */}
      <td style={cell}><ActiveBadge active={p.isActive} tk={tk} /></td>

      {/* seller */}
      <td style={{ ...cell, color: tk.textSec }}>
        {p.seller?.name ? (
          <div style={{ display:"flex", alignItems:"center", gap:7 }}>
            <div style={{
              width:26, height:26, borderRadius:"50%",
              background: ACCENT + "22", border:`1px solid ${ACCENT}44`,
              display:"flex", alignItems:"center", justifyContent:"center",
              fontSize:10, fontWeight:700, color:ACCENT, flexShrink:0,
              textTransform:"uppercase",
            }}>
              {p.seller.name.charAt(0)}
            </div>
            <span style={{ fontSize:13 }}>{p.seller.name}</span>
          </div>
        ) : <span style={{ color: tk.textMut }}>—</span>}
      </td>
    </tr>
  );
}

// ─── Skeleton rows (while loading) ───────────────────────────────────────────
function SkeletonRow({ tk }) {
  const pulse = {
    background: `linear-gradient(90deg, ${tk.skeletonBg} 25%, ${tk.surfaceHov} 50%, ${tk.skeletonBg} 75%)`,
    backgroundSize: "200% 100%",
    animation: "_sk_pulse 1.4s ease infinite",
    borderRadius: 6,
    height: 14,
  };
  const cell = { padding: "16px 18px", borderBottom: `1px solid ${tk.border}`, verticalAlign:"middle" };
  return (
    <tr>
      <td style={cell}><div style={{ ...pulse, width:44, height:44, borderRadius:10 }} /></td>
      {[130,80,60,40,60,100].map((w,i) => (
        <td key={i} style={cell}><div style={{ ...pulse, width: w }} /></td>
      ))}
    </tr>
  );
}

// ─── Empty state ──────────────────────────────────────────────────────────────
function EmptyState({ search, tk }) {
  return (
    <tr>
      <td colSpan={7}>
        <div style={{ padding:"56px 24px", textAlign:"center" }}>
          <div style={{ fontSize:40, marginBottom:12 }}>📦</div>
          <div style={{ fontSize:15, fontWeight:600, color:tk.textPri, marginBottom:6 }}>
            No products found
          </div>
          <div style={{ fontSize:13, color:tk.textMut }}>
            {search ? `No results for "${search}"` : "Products will appear here once added."}
          </div>
        </div>
      </td>
    </tr>
  );
}

// ─── PRODUCTS (main export — logic 100% original) ─────────────────────────────
export default function Products() {
  // ── original state & logic (completely unchanged) ────────────────
  const [items, setItems]           = useState([]);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState("");
  const [page, setPage]             = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch]         = useState("");
  const debouncedSearch             = useDebounce(search, 500);

  useEffect(() => {
    const run = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await fetchProducts({ page, search: debouncedSearch });
        setItems(data.products || []);
        setTotalPages(data.pagination?.totalPages || 1);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load products");
      } finally {
        setLoading(false);
      }
    };
    run();
  }, [page, debouncedSearch]);
  // ── end original logic ───────────────────────────────────────────

  const isDark = useTheme();
  const tk     = isDark ? TOKENS.dark : TOKENS.light;

  const COLS = ["Image","Title","Category","Price","Stock","Status","Seller"];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Sora:wght@400;500;600;700&display=swap');
        @keyframes _d_fadein { from { opacity:0; transform:translateY(8px) } to { opacity:1; transform:none } }
        @keyframes _sk_pulse {
          0%   { background-position: 200% 0 }
          100% { background-position: -200% 0 }
        }
        ::placeholder { color: ${tk.textMut}; opacity: 1; }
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
        <div style={{ position:"absolute", inset:0, pointerEvents:"none", zIndex:0 }}>
          <div style={{ position:"absolute", top:"-12%", left:"-8%", width:480, height:480, borderRadius:"50%",
            background:`radial-gradient(circle, ${tk.orb1} 0%, transparent 68%)`, transition:"background .35s ease" }} />
          <div style={{ position:"absolute", bottom:"-10%", right:"-8%", width:520, height:520, borderRadius:"50%",
            background:`radial-gradient(circle, ${tk.orb2} 0%, transparent 68%)`, transition:"background .35s ease" }} />
        </div>

        <div style={{ position:"relative", zIndex:1, maxWidth:1280, margin:"0 auto" }}>

          {/* ── Header ── */}
          <div style={{
            display:"flex", alignItems:"center", justifyContent:"space-between",
            marginBottom:24, flexWrap:"wrap", gap:12,
            animation:"_d_fadein .42s ease forwards",
          }}>
            <div style={{ display:"flex", alignItems:"center", gap:12 }}>
              <div style={{
                width:3, height:28, borderRadius:2,
                background:`linear-gradient(180deg, ${ACCENT}, #14b8a6)`,
              }} />
              <div>
                <h1 style={{ margin:0, fontSize:22, fontWeight:700, color:tk.textPri, transition:"color .3s ease" }}>
                  Products
                </h1>
                {!loading && !error && (
                  <p style={{ margin:0, fontSize:12, color:tk.textMut, marginTop:2, transition:"color .3s ease" }}>
                    {items.length} result{items.length !== 1 ? "s" : ""} on page {page} of {totalPages}
                  </p>
                )}
              </div>
            </div>

            <SearchBar
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              tk={tk}
            />
          </div>

          {/* ── Error ── */}
          {error && (
            <div style={{
              background:"rgba(239,68,68,.1)", border:"1px solid rgba(239,68,68,.28)",
              borderRadius:12, padding:"14px 18px",
              color:"#ef4444", fontSize:13, marginBottom:20,
              display:"flex", alignItems:"center", gap:10,
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              {error}
            </div>
          )}

          {/* ── Table card ── */}
          {!error && (
            <div style={{
              background: tk.surface,
              border: `1px solid ${tk.border}`,
              borderRadius: 18,
              overflow: "hidden",
              boxShadow: tk.cardShadow,
              transition: "background .35s ease, border-color .35s ease, box-shadow .35s ease",
              animation: "_d_fadein .5s ease .08s both",
            }}>
              <div style={{ overflowX:"auto" }}>
                <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13, fontFamily:"'Sora', sans-serif" }}>
                  <thead>
                    <tr style={{ background: isDark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.025)" }}>
                      {COLS.map(h => (
                        <th key={h} style={{
                          padding:"12px 18px", textAlign:"left",
                          fontSize:11, fontWeight:600, letterSpacing:".07em",
                          textTransform:"uppercase", color:tk.textMut,
                          borderBottom:`1px solid ${tk.border}`,
                          whiteSpace:"nowrap",
                          transition:"color .3s ease, border-color .3s ease",
                        }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {loading
                      ? Array.from({ length: 6 }).map((_, i) => <SkeletonRow key={i} tk={tk} />)
                      : items.length === 0
                      ? <EmptyState search={search} tk={tk} />
                      : items.map((p, i) => (
                          <ProductRow key={p._id} product={p} index={i} tk={tk} />
                        ))
                    }
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ── Pagination ── */}
          {!loading && !error && totalPages > 1 && (
            <div style={{ marginTop:20 }}>
              <Pagination page={page} totalPages={totalPages} onChange={setPage} />
            </div>
          )}
        </div>
      </div>
    </>
  );
}
