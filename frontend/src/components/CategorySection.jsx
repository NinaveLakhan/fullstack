import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../Context/ThemeContext";

/* ─── Inject CSS animations ─── */
const injectStyles = () => {
  if (document.getElementById("cat-styles")) return;
  const style = document.createElement("style");
  style.id = "cat-styles";
  style.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&display=swap');

    @keyframes shimmer {
      0%   { background-position: -200% center; }
      100% { background-position:  200% center; }
    }
    @keyframes floatUp {
      0%   { opacity: 0; transform: translateY(32px) scale(0.96); }
      100% { opacity: 1; transform: translateY(0)   scale(1);    }
    }
    @keyframes pulseRing {
      0%   { transform: scale(1);    opacity: .7; }
      100% { transform: scale(1.7);  opacity: 0;  }
    }
    @keyframes scanline {
      0%   { transform: translateY(-100%); }
      100% { transform: translateY(400%);  }
    }
    @keyframes badgePop {
      0%   { transform: scale(0) rotate(-12deg); opacity: 0; }
      70%  { transform: scale(1.15) rotate(2deg); opacity: 1; }
      100% { transform: scale(1) rotate(0deg);   opacity: 1; }
    }

    .cat-card {
      animation: floatUp .6s cubic-bezier(.22,1,.36,1) both;
    }
    .cat-card:hover .cat-scanline {
      animation: scanline 1.4s linear infinite;
    }
    .cat-card:hover .cat-badge {
      animation: badgePop .4s cubic-bezier(.34,1.56,.64,1) both;
    }
    .cat-title-line {
      transition: width .45s cubic-bezier(.22,1,.36,1);
      width: 0;
    }
    .cat-card:hover .cat-title-line {
      width: 100%;
    }
    .cat-shimmer-text {
      background: linear-gradient(
        90deg,
        #10b981 0%, #34d399 30%, #a7f3d0 50%, #34d399 70%, #10b981 100%
      );
      background-size: 200% auto;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      animation: shimmer 3s linear infinite;
    }
    .cat-pulse-dot {
      position: relative;
      display: inline-block;
      width: 8px; height: 8px;
      border-radius: 50%;
      background: #10b981;
    }
    .cat-pulse-dot::before {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: 50%;
      background: #10b981;
      animation: pulseRing 1.6s ease-out infinite;
    }
    .cat-toggle-btn {
      transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease;
    }
    .cat-toggle-btn:hover {
      transform: scale(1.05);
      border-color: rgba(16,185,129,.5) !important;
      box-shadow: 0 8px 32px rgba(16,185,129,.2) !important;
    }
    .cat-view-all-btn {
      transition: background .25s ease;
    }
    .cat-view-all-btn:hover {
      background: rgba(16,185,129,.15) !important;
    }

    /* Responsive grid */
    .cat-grid {
      grid-template-columns: repeat(6, 1fr);
    }
    @media (max-width: 1024px) {
      .cat-grid { grid-template-columns: repeat(4, 1fr); }
    }
    @media (max-width: 768px) {
      .cat-grid { grid-template-columns: repeat(3, 1fr); }
    }
    @media (max-width: 480px) {
      .cat-grid { grid-template-columns: repeat(2, 1fr); }
    }
  `;
  document.head.appendChild(style);
};

const SUBCATS = {
  "Electronics": ["Mobiles", "Laptops", "Headphones", "Cameras", "Gaming", "Accessories", "Fridge", "AC"],
  "Fashion": ["Men", "Women", "Children"],
  "Groceries": ["Fruits & Vegetables", "Snacks", "Beverages"],
  "Home & Kitchen": ["Appliances", "Cookware", "Furniture"],
  "Beauty": [],
  "Furniture": [],
  "Baby & Kids": [],
};
/* ─── Category data ─── */
const CATEGORIES = [
  { key: "mobiles",     title: "Mobiles",        emoji: "📱", accent: "#6366f1", img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&h=500&fit=crop" },
  { key: "laptops",     title: "Laptops",         emoji: "💻", accent: "#0ea5e9", img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&h=500&fit=crop" },
  { key: "headphones",  title: "Headphones",      emoji: "🎧", accent: "#ec4899", img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop" },
  { key: "cameras",     title: "Cameras",         emoji: "📷", accent: "#f59e0b", img: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500&h=500&fit=crop" },
  { key: "gaming",      title: "Gaming",          emoji: "🎮", accent: "#8b5cf6", img: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=500&h=500&fit=crop" },
  { key: "accessories", title: "Accessories",     emoji: "⌚", accent: "#10b981", img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop" },
  { key: "fashion",     title: "Fashion",         emoji: "👗", accent: "#f43f5e", img: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=500&h=500&fit=crop" },
  { key: "groceries",   title: "Groceries",       emoji: "🛒", accent: "#22c55e", img: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&h=500&fit=crop" },
  { key: "beauty",      title: "Beauty",          emoji: "💄", accent: "#e879f9", img: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500&h=500&fit=crop" },
  { key: "kitchen",     title: "Home & Kitchen",  emoji: "🍳", accent: "#fb923c", img: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=500&h=500&fit=crop" },
  { key: "furniture",   title: "Furniture",       emoji: "🛋️", accent: "#a78bfa", img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&h=500&fit=crop" },
  { key: "baby",        title: "Baby & Kids",     emoji: "🧸", accent: "#38bdf8", img: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=500&h=500&fit=crop" },
];

/* ─── Card component ─── */
function CategoryCard({ cat, index }) {
  const [hovered, setHovered] = useState(false);

  const subcats = SUBCATS[cat.title] || [];

  return (
    <div className="cat-card" style={{ animationDelay: `${index * 65}ms` }}>
      <Link
        to={`/shop?category=${encodeURIComponent(cat.title)}`}
        style={{
          textDecoration: "none",
          borderRadius: 18,
          overflow: "hidden",
          display: "block",
          position: "relative",
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div
          style={{
            transition: "transform .4s cubic-bezier(.22,1,.36,1), box-shadow .4s ease",
            transform: hovered ? "scale(1.04) translateY(-5px)" : "scale(1) translateY(0)",
            boxShadow: hovered
              ? `0 20px 44px -8px ${cat.accent}55, 0 6px 16px -4px ${cat.accent}33`
              : "0 3px 16px rgba(0,0,0,.18)",
            borderRadius: 18,
          }}
        >
          <div style={{ position: "relative", paddingBottom: "118%" }}>
            <img
              src={cat.img}
              alt={cat.title}
              loading="lazy"
              style={{
                position: "absolute", inset: 0,
                width: "100%", height: "100%",
                objectFit: "cover",
                transition: "transform .65s cubic-bezier(.22,1,.36,1)",
                transform: hovered ? "scale(1.13)" : "scale(1)",
              }}
            />
            <div style={{
              position: "absolute", inset: 0,
              background: `linear-gradient(165deg, ${cat.accent}40 0%, rgba(0,0,0,.78) 100%)`,
              transition: "opacity .4s",
              opacity: hovered ? 0.92 : 0.75,
            }} />
            <div
              className="cat-scanline"
              style={{
                position: "absolute", inset: 0, pointerEvents: "none",
                background: `linear-gradient(to bottom, transparent 38%, ${cat.accent}28 50%, transparent 62%)`,
                opacity: hovered ? 1 : 0,
                transition: "opacity .3s",
              }}
            />
            <div style={{
              position: "absolute", inset: 0,
              borderRadius: 18,
              border: `2px solid ${cat.accent}`,
              opacity: hovered ? 1 : 0,
              transition: "opacity .35s",
              pointerEvents: "none",
              zIndex: 2,
            }} />
            <div style={{
              position: "absolute", top: 10, left: 12,
              fontFamily: "'Syne', sans-serif",
              fontSize: 11, fontWeight: 700, letterSpacing: "0.06em",
              color: "rgba(255,255,255,.5)",
              transition: "opacity .3s",
              opacity: hovered ? 0 : 1,
            }}>
              {String(index + 1).padStart(2, "0")}
            </div>
            <div
              className="cat-badge"
              style={{
                position: "absolute", top: 10, right: 10,
                width: 36, height: 36,
                borderRadius: "50%",
                background: "rgba(255,255,255,.15)",
                backdropFilter: "blur(10px)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 18,
                opacity: hovered ? 1 : 0,
                boxShadow: `0 0 0 2px ${cat.accent}88`,
                zIndex: 3,
              }}
            >
              {cat.emoji}
            </div>
            <div style={{
              position: "absolute", inset: 0,
              display: "flex", flexDirection: "column",
              justifyContent: "flex-end",
              padding: "14px 14px 16px",
              zIndex: 3,
            }}>
              <h3 style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 800,
                fontSize: "clamp(.8rem, 1.5vw, 1rem)",
                color: "#fff",
                lineHeight: 1.2,
                marginBottom: 6,
                letterSpacing: "-0.01em",
                textShadow: "0 2px 8px rgba(0,0,0,.55)",
              }}>
                {cat.title}
              </h3>
              <div style={{ height: 2, borderRadius: 2, background: cat.accent }} className="cat-title-line" />
              <div style={{
                marginTop: 10,
                opacity: hovered ? 1 : 0,
                transform: hovered ? "translateY(0)" : "translateY(10px)",
                transition: "opacity .3s, transform .35s cubic-bezier(.22,1,.36,1)",
              }}>
                <span style={{
                  display: "inline-flex", alignItems: "center", gap: 5,
                  background: "rgba(255,255,255,.16)",
                  backdropFilter: "blur(10px)",
                  border: `1px solid ${cat.accent}99`,
                  borderRadius: 999,
                  padding: "4px 12px",
                  fontSize: 11,
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 700,
                  letterSpacing: "0.07em",
                  color: "#fff",
                  textTransform: "uppercase",
                }}>
                  Explore
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
            </div>
          </div>
        </div>
      </Link>
      {subcats.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 10 }}>
          {subcats.slice(0, 6).map((s) => (
            <Link
              key={s}
              to={`/shop?category=${encodeURIComponent(cat.title)}&subCategory=${encodeURIComponent(s)}`}
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: 11,
                padding: "6px 10px",
                borderRadius: 999,
                border: `1px solid ${cat.accent}55`,
                color: "#0f172a",
                background: "rgba(255,255,255,.85)",
                textDecoration: "none",
              }}
            >
              {s}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── Main Section ─── */
export default function CategorySection() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [showAll, setShowAll] = useState(false);
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => { injectStyles(); }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.06 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const displayed = showAll ? CATEGORIES : CATEGORIES.slice(0, 6);

  /* ── Theme tokens ── */
  const bg     = isDark ? "#0a0d12"                : "#f0f4f8";
  const cardBg = isDark ? "rgba(255,255,255,.04)"  : "rgba(255,255,255,.75)";
  const txt    = isDark ? "#f1f5f9"                : "#0f172a";
  const sub    = isDark ? "#64748b"                : "#94a3b8";
  const bdr    = isDark ? "rgba(255,255,255,.08)"  : "rgba(0,0,0,.07)";

  return (
    <section
      id="categories"
      ref={ref}
      style={{
        background: bg,
        padding: "72px 0 88px",
        position: "relative",
        overflow: "hidden",
        transition: "background .4s",
        scrollMarginTop: 80,
      }}
    >
      {/* Background blobs */}
      <div style={{
        position: "absolute", top: -140, left: -100, width: 420, height: 420,
        borderRadius: "50%", pointerEvents: "none",
        background: isDark
          ? "radial-gradient(circle, rgba(16,185,129,.14) 0%, transparent 70%)"
          : "radial-gradient(circle, rgba(16,185,129,.1) 0%, transparent 70%)",
      }} />
      <div style={{
        position: "absolute", bottom: -120, right: -80, width: 380, height: 380,
        borderRadius: "50%", pointerEvents: "none",
        background: isDark
          ? "radial-gradient(circle, rgba(99,102,241,.14) 0%, transparent 70%)"
          : "radial-gradient(circle, rgba(99,102,241,.08) 0%, transparent 70%)",
      }} />

      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>

        {/* ── Header ── */}
        <div
          style={{
            display: "flex", alignItems: "flex-end",
            justifyContent: "space-between", marginBottom: 48,
            opacity: visible ? 1 : 0,
            transform: visible ? "none" : "translateY(24px)",
            transition: "opacity .65s ease, transform .65s ease",
          }}
        >
          <div>
            {/* Eyebrow */}
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <span className="cat-pulse-dot" />
              <span style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: 11, fontWeight: 700,
                letterSpacing: "0.14em", textTransform: "uppercase",
                color: "#10b981",
              }}>
                Curated Collections
              </span>
            </div>

            <h2 style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: "clamp(1.9rem, 4.5vw, 3rem)",
              fontWeight: 800, lineHeight: 1.1,
              letterSpacing: "-0.03em", color: txt, marginBottom: 10,
            }}>
              Shop by <span className="cat-shimmer-text">Category</span>
            </h2>
            <p style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: 14, color: sub,
            }}>
              {CATEGORIES.length} categories · hand-picked for you
            </p>
          </div>

          {/* Desktop CTA */}
          <Link
            to="/shop"
            className="cat-view-all-btn"
            style={{
              display: "none",      /* shown via tailwind below */
              alignItems: "center", gap: 8,
              fontFamily: "'Syne', sans-serif",
              fontWeight: 700, fontSize: 12,
              letterSpacing: "0.08em", textTransform: "uppercase",
              color: "#10b981",
              padding: "11px 22px",
              borderRadius: 999,
              border: "1.5px solid rgba(16,185,129,.35)",
              background: isDark ? "rgba(16,185,129,.07)" : "rgba(16,185,129,.05)",
              textDecoration: "none",
            }}
            // Tailwind hidden/flex by breakpoint
            // The inline "display:none" is overridden by Tailwind's sm:flex
          >
            View All
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>

        {/* ── Grid ── */}
        <div
          style={{
            display: "grid",
            gap: 16,
          }}
          className="cat-grid"
        >
          {displayed.map((cat, i) => (
            <CategoryCard key={cat.key} cat={cat} index={i} />
          ))}
        </div>

        {/* ── Toggle button ── */}
        {CATEGORIES.length > 6 && (
          <div style={{ display: "flex", justifyContent: "center", marginTop: 44 }}>
            <button
              onClick={() => setShowAll(v => !v)}
              className="cat-toggle-btn"
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 700, fontSize: 12,
                letterSpacing: "0.09em", textTransform: "uppercase",
                color: txt, cursor: "pointer",
                display: "flex", alignItems: "center", gap: 10,
                padding: "14px 32px",
                borderRadius: 999,
                border: `1.5px solid ${bdr}`,
                background: cardBg,
                backdropFilter: "blur(14px)",
                boxShadow: isDark ? "0 4px 24px rgba(0,0,0,.35)" : "0 4px 20px rgba(0,0,0,.09)",
              }}
            >
              {showAll ? "Show Less" : `+ ${CATEGORIES.length - 6} More Categories`}
              <svg
                width="16" height="16" viewBox="0 0 24 24" fill="none"
                stroke="#10b981" strokeWidth="2.5"
                style={{
                  transform: showAll ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform .4s cubic-bezier(.22,1,.36,1)",
                }}
              >
                <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        )}

        {/* ── Mobile view all ── */}
        <div className="sm:hidden" style={{ display: "flex", justifyContent: "center", marginTop: 20 }}>
          <Link
            to="/shop"
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 600, fontSize: 13,
              color: "#10b981", textDecoration: "none",
              display: "flex", alignItems: "center", gap: 6,
            }}
          >
            View All Categories
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>

      </div>
    </section>
  );
}
