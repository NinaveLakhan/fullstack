import React, { useEffect, useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";
import { FaSearch, FaFire } from "react-icons/fa";
import api from "../api/axios";
import { useLocation } from "react-router-dom";

/* ─────────────────────────────────────────
   Inject once: keyframes + base styles
───────────────────────────────────────── */
const injectStyles = () => {
  if (document.getElementById("search-styles")) return;
  const s = document.createElement("style");
  s.id = "search-styles";
  s.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,400&display=swap');

    /* ── Keyframes ── */
    @keyframes srFadeUp {
      from { opacity:0; transform:translateY(22px) scale(.97); }
      to   { opacity:1; transform:translateY(0)    scale(1);   }
    }
    @keyframes srFadeIn {
      from { opacity:0; }
      to   { opacity:1; }
    }
    @keyframes srSlideDown {
      from { opacity:0; transform:translateY(-12px); }
      to   { opacity:1; transform:translateY(0); }
    }
    @keyframes srShimmer {
      0%   { background-position:-200% center; }
      100% { background-position: 200% center; }
    }
    @keyframes srPulse {
      0%,100% { opacity:.5; transform:scale(1);   }
      50%      { opacity:1;  transform:scale(1.04); }
    }
    @keyframes srSpin {
      to { transform:rotate(360deg); }
    }
    @keyframes srBarGrow {
      from { transform:scaleX(0); }
      to   { transform:scaleX(1); }
    }
    @keyframes srRingPop {
      0%   { box-shadow:0 0 0 0 rgba(16,185,129,.55); }
      70%  { box-shadow:0 0 0 10px rgba(16,185,129,0); }
      100% { box-shadow:0 0 0 0 rgba(16,185,129,0);   }
    }
    @keyframes srTagIn {
      from { opacity:0; transform:scale(.8) translateY(6px); }
      to   { opacity:1; transform:scale(1)  translateY(0);   }
    }
    @keyframes srFloatY {
      0%,100% { transform:translateY(0); }
      50%     { transform:translateY(-8px); }
    }
    @keyframes srCursorBlink {
      0%,100% { opacity:1; }
      50%     { opacity:0; }
    }

    /* ── Utilities ── */
    .sr-page        { font-family:'DM Sans',sans-serif; }
    .sr-heading     { font-family:'Syne',sans-serif; }

    .sr-input-wrap  { animation: srFadeUp .5s cubic-bezier(.22,1,.36,1) both; }

    .sr-input {
      font-family:'DM Sans',sans-serif;
      font-size:1rem;
      transition: box-shadow .3s, border-color .3s, background .3s;
    }
    .sr-input:focus {
      outline:none;
      box-shadow: 0 0 0 3px rgba(16,185,129,.28), 0 8px 32px rgba(16,185,129,.12);
      border-color: #10b981 !important;
    }
    .sr-input::placeholder { opacity:.5; }

    .sr-clear-btn {
      transition: opacity .2s, transform .2s;
    }
    .sr-clear-btn:hover { transform:scale(1.15); }

    /* Pill tags */
    .sr-tag {
      font-family:'DM Sans',sans-serif;
      transition: background .2s, color .2s, transform .2s, box-shadow .2s;
      animation: srTagIn .35s cubic-bezier(.34,1.56,.64,1) both;
    }
    .sr-tag:hover {
      transform:scale(1.07) translateY(-2px);
      box-shadow:0 4px 16px rgba(16,185,129,.22);
    }

    /* Section titles */
    .sr-section-title {
      animation: srFadeUp .5s cubic-bezier(.22,1,.36,1) both;
    }
    .sr-section-bar {
      height:3px; border-radius:3px;
      transform-origin:left;
      animation: srBarGrow .6s cubic-bezier(.22,1,.36,1) .15s both;
    }

    /* Result cards wrapper */
    .sr-result-item {
      animation: srFadeUp .5s cubic-bezier(.22,1,.36,1) both;
    }

    /* Skeleton shimmer */
    .sr-skeleton {
      background: linear-gradient(90deg, #e2e8f0 25%, #f1f5f9 50%, #e2e8f0 75%);
      background-size:200% 100%;
      animation: srShimmer 1.4s ease infinite;
      border-radius:12px;
    }
    .dark .sr-skeleton {
      background: linear-gradient(90deg, #1e293b 25%, #273042 50%, #1e293b 75%);
      background-size:200% 100%;
    }

    /* Spinner */
    .sr-spinner {
      width:36px; height:36px;
      border:3px solid rgba(16,185,129,.2);
      border-top-color:#10b981;
      border-radius:50%;
      animation: srSpin .8s linear infinite;
    }

    /* Empty state float */
    .sr-empty-icon { animation: srFloatY 3s ease-in-out infinite; }

    /* Shimmer text */
    .sr-shimmer-text {
      background: linear-gradient(90deg,#10b981,#34d399,#a7f3d0,#34d399,#10b981);
      background-size:200% auto;
      -webkit-background-clip:text;
      -webkit-text-fill-color:transparent;
      background-clip:text;
      animation: srShimmer 3s linear infinite;
    }

    /* Search input ring pop on focus */
    .sr-input-ring:focus-within {
      animation: srRingPop 1.2s ease-out;
    }

    /* Trending fire icon pulse */
    .sr-fire { animation: srPulse 1.8s ease-in-out infinite; }

    /* Cursor blink in placeholder */
    .sr-cursor::after {
      content:'|';
      animation: srCursorBlink 1s step-end infinite;
      color:#10b981;
      font-weight:300;
    }

    /* Stagger delay helpers */
    .sr-d1{animation-delay:.05s}
    .sr-d2{animation-delay:.10s}
    .sr-d3{animation-delay:.15s}
    .sr-d4{animation-delay:.20s}
    .sr-d5{animation-delay:.25s}
    .sr-d6{animation-delay:.30s}
    .sr-d7{animation-delay:.35s}
    .sr-d8{animation-delay:.40s}
    .sr-d9{animation-delay:.45s}
    .sr-d10{animation-delay:.50s}
  `;
  document.head.appendChild(s);
};

/* ─────────────────────────────────────────
   Skeleton grid
───────────────────────────────────────── */
function SkeletonGrid({ count = 10 }) {
  return (
    <div style={{
      display:"grid",
      gridTemplateColumns:"repeat(auto-fill,minmax(168px,1fr))",
      gap:16,
    }}>
      {Array.from({length:count}).map((_,i) => (
        <div key={i} style={{animationDelay:`${i*40}ms`}} className="sr-result-item">
          <div className="sr-skeleton" style={{height:220,marginBottom:8}} />
          <div className="sr-skeleton" style={{height:14,width:"75%",marginBottom:6}} />
          <div className="sr-skeleton" style={{height:14,width:"50%"}} />
        </div>
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────
   Results grid with staggered entrance
───────────────────────────────────────── */
function ResultsGrid({ items }) {
  return (
    <div style={{
      display:"grid",
      gridTemplateColumns:"repeat(auto-fill,minmax(168px,1fr))",
      gap:16,
    }}>
      {items.map((item, i) => (
        <div
          key={item._id}
          className="sr-result-item"
          style={{animationDelay:`${Math.min(i,14)*45}ms`}}
        >
          <ProductCard item={item} />
        </div>
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────
   Section Header
───────────────────────────────────────── */
function SectionHeader({ icon, label, accent = "#10b981" }) {
  return (
    <div className="sr-section-title" style={{marginBottom:24}}>
      <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>
        <span style={{fontSize:18}}>{icon}</span>
        <span className="sr-heading" style={{
          fontSize:18, fontWeight:700, letterSpacing:"-0.02em",
        }}>
          {label}
        </span>
      </div>
      <div className="sr-section-bar" style={{background:accent,width:48}} />
    </div>
  );
}

/* ─────────────────────────────────────────
   Main Search Page
───────────────────────────────────────── */
export default function Search() {
  const [results, setResults]           = useState([]);
  const [loading, setLoading]           = useState(false);
  const [trending, setTrending]         = useState([]);
  const [isDark, setIsDark]             = useState(false);
  const location                        = useLocation();

  useEffect(() => { injectStyles(); }, []);

  /* Detect dark mode from document */
  useEffect(() => {
    const check = () => setIsDark(document.documentElement.classList.contains("dark"));
    check();
    const obs = new MutationObserver(check);
    obs.observe(document.documentElement, {attributes:true,attributeFilter:["class"]});
    return () => obs.disconnect();
  }, []);

  const searchParams = new URLSearchParams(location.search);
  const query = (searchParams.get("q") || "").trim();

  /* Debounced search */
  useEffect(() => {
    if (!query) { setResults([]); return; }
    const id = setTimeout(async () => {
      try {
        setLoading(true);
        const { data } = await api.get("/products/search", {params:{q:query,limit:30}});
        setResults(data.products || []);
      } catch { setResults([]); }
      finally { setLoading(false); }
    }, 350);
    return () => clearTimeout(id);
  }, [query]);

  /* Trending */
  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get("/products", {params:{limit:10}});
        setTrending(data.products || []);
      } catch { setTrending([]); }
    })();
  }, []);

  const recommendations = useMemo(() => trending.slice(0, 10), [trending]);

  /* ── Theme tokens ── */
  const bg        = isDark ? "#080b10"                        : "#f0f4f8";
  const txt       = isDark ? "#f1f5f9"                        : "#0f172a";
  const sub       = isDark ? "#64748b"                        : "#94a3b8";
  const border    = isDark ? "rgba(255,255,255,.1)"           : "rgba(0,0,0,.09)";
  const tagBg     = isDark ? "rgba(255,255,255,.07)"          : "rgba(0,0,0,.05)";
  const inputBg   = isDark ? "rgba(255,255,255,.06)"          : "#ffffff";

  const ACCENT = "#10b981";

  return (
    <div
      className="sr-page"
      style={{
        minHeight:"100vh",
        background: bg,
        color: txt,
        paddingTop:96,
        paddingBottom:80,
        transition:"background .4s, color .4s",
        position:"relative",
        overflow:"hidden",
      }}
    >
      {/* ── Decorative background blobs ── */}
      <div style={{
        position:"absolute", top:-160, left:-120, width:480, height:480,
        borderRadius:"50%", pointerEvents:"none",
        background: isDark
          ? "radial-gradient(circle,rgba(16,185,129,.1) 0%,transparent 70%)"
          : "radial-gradient(circle,rgba(16,185,129,.08) 0%,transparent 70%)",
      }}/>
      <div style={{
        position:"absolute", top:200, right:-100, width:360, height:360,
        borderRadius:"50%", pointerEvents:"none",
        background: isDark
          ? "radial-gradient(circle,rgba(99,102,241,.1) 0%,transparent 70%)"
          : "radial-gradient(circle,rgba(99,102,241,.06) 0%,transparent 70%)",
      }}/>
      <div style={{
        position:"absolute", bottom:-80, left:"30%", width:320, height:320,
        borderRadius:"50%", pointerEvents:"none",
        background: isDark
          ? "radial-gradient(circle,rgba(236,72,153,.07) 0%,transparent 70%)"
          : "radial-gradient(circle,rgba(236,72,153,.05) 0%,transparent 70%)",
      }}/>

      <div style={{maxWidth:1280,margin:"0 auto",padding:"0 24px",position:"relative"}}>

        {/* ══════════════════════════════════════
            Hero Search Block
        ══════════════════════════════════════ */}
        <div className="sr-input-wrap" style={{maxWidth:680,margin:"0 auto 40px"}}>

          {/* Page title */}
          <div style={{textAlign:"center",marginBottom:28}}>
            <p style={{
              fontFamily:"'Syne',sans-serif",
              fontSize:11, fontWeight:700,
              letterSpacing:"0.14em",
              textTransform:"uppercase",
              color:ACCENT, marginBottom:10,
              display:"flex",alignItems:"center",justifyContent:"center",gap:8,
            }}>
              <span style={{
                display:"inline-block",width:6,height:6,
                borderRadius:"50%",background:ACCENT,
                boxShadow:`0 0 8px ${ACCENT}`,
              }}/>
              Discover Products
            </p>
            <h1 className="sr-heading" style={{
              fontSize:"clamp(1.8rem,5vw,3rem)",
              fontWeight:800, lineHeight:1.1,
              letterSpacing:"-0.03em", color:txt,
            }}>
              What are you{" "}
              <span className="sr-shimmer-text">looking for?</span>
            </h1>
          </div>

          {/* No input here; use the Navbar search bar */}
        </div>

        {/* No local recent searches; rely on Navbar search */}

        {/* ══════════════════════════════════════
            Search Results
        ══════════════════════════════════════ */}
        {query && (
          <section style={{animation:"srFadeIn .35s ease both"}}>
            {/* Header row */}
            <div style={{
              display:"flex",alignItems:"center",
              justifyContent:"space-between",
              marginBottom:24,
            }}>
              <div className="sr-section-title" style={{marginBottom:0}}>
                <div style={{display:"flex",alignItems:"center",gap:10}}>
                  <FaSearch size={14} style={{color:ACCENT}}/>
                  <span className="sr-heading" style={{fontSize:18,fontWeight:700,letterSpacing:"-0.02em"}}>
                    Results for{" "}
                    <span style={{color:ACCENT}}>"{query}"</span>
                  </span>
                </div>
              </div>
              {!loading && results.length > 0 && (
                <span style={{
                  fontFamily:"'DM Sans',sans-serif",
                  fontSize:13,color:sub,
                  background:tagBg,
                  border:`1px solid ${border}`,
                  padding:"4px 12px",borderRadius:999,
                }}>
                  {results.length} found
                </span>
              )}
            </div>

            {/* States */}
            {loading ? (
              <SkeletonGrid count={10}/>
            ) : results.length === 0 ? (
              <div style={{
                textAlign:"center",
                padding:"72px 0",
                animation:"srFadeUp .5s ease both",
              }}>
                <div className="sr-empty-icon" style={{fontSize:56,marginBottom:16}}>🔍</div>
                <h3 className="sr-heading" style={{fontSize:20,fontWeight:700,marginBottom:8,color:txt}}>
                  No results found
                </h3>
                <p style={{color:sub,fontFamily:"'DM Sans',sans-serif",fontSize:14}}>
                  Try different keywords or browse trending products below
                </p>
              </div>
            ) : (
              <ResultsGrid items={results}/>
            )}
          </section>
        )}

        {/* ══════════════════════════════════════
            Trending / Recommendations
        ══════════════════════════════════════ */}
        {!query && (
          <section style={{animation:"srFadeUp .5s cubic-bezier(.22,1,.36,1) .1s both"}}>
            <SectionHeader
              icon={<FaFire className="sr-fire" style={{color:"#f97316"}}/>}
              label="Trending Right Now"
              accent="#f97316"
            />

            {recommendations.length === 0 ? (
              <SkeletonGrid count={10}/>
            ) : (
              <ResultsGrid items={recommendations}/>
            )}
          </section>
        )}

      </div>
    </div>
  );
}
