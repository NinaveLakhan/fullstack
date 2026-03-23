import React, { useState, useEffect, useRef } from "react";
import { Menu, X, Filter, ChevronDown, Star, DollarSign, Tag, Package } from "lucide-react";
import { useLocation } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { getAllProducts } from "../api/product.api";

/* ── Keyframes & base styles injected once ── */
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Outfit:wght@300;400;500;600&display=swap');

  :root {
    --accent: #f59e0b;
    --accent2: #10b981;
    --accent3: #6366f1;
    --card-bg-light: rgba(255,255,255,0.85);
    --card-bg-dark: rgba(17,24,39,0.85);
  }

  /* ── Orb drift ── */
  @keyframes pp-orb1 {
    0%,100%{ transform:translate(0,0) scale(1); }
    40%    { transform:translate(40px,-60px) scale(1.12); }
    70%    { transform:translate(-20px,40px) scale(0.92); }
  }
  @keyframes pp-orb2 {
    0%,100%{ transform:translate(0,0) scale(1); }
    30%    { transform:translate(-50px,30px) scale(0.88); }
    65%    { transform:translate(30px,-50px) scale(1.08); }
  }
  @keyframes pp-orb3 {
    0%,100%{ transform:translate(0,0) scale(1); }
    50%    { transform:translate(20px,30px) scale(1.15); }
  }
  .pp-orb { position:absolute; border-radius:50%; will-change:transform; pointer-events:none; }
  .pp-orb1 { animation: pp-orb1 18s ease-in-out infinite; }
  .pp-orb2 { animation: pp-orb2 22s ease-in-out infinite; }
  .pp-orb3 { animation: pp-orb3 14s ease-in-out infinite; }

  /* ── Grid ── */
  @keyframes pp-grid { 0%,100%{opacity:.04} 50%{opacity:.09} }
  .pp-grid { animation: pp-grid 8s ease-in-out infinite; }

  /* ── Page in ── */
  @keyframes pp-head-in {
    from { opacity:0; transform:translateY(-24px); }
    to   { opacity:1; transform:translateY(0); }
  }
  .pp-head-in { animation: pp-head-in 0.6s cubic-bezier(0.22,1,0.36,1) both; }

  /* ── Filter chips ── */
  @keyframes pp-chip-in {
    from { opacity:0; transform:scale(0.7) translateY(8px); }
    to   { opacity:1; transform:scale(1) translateY(0); }
  }
  .pp-chip-in { animation: pp-chip-in 0.3s cubic-bezier(0.34,1.56,0.64,1) both; }

  /* ── Sidebar ── */
  @keyframes pp-sidebar-in  { from{transform:translateX(-100%)} to{transform:translateX(0)} }
  @keyframes pp-sidebar-out { from{transform:translateX(0)} to{transform:translateX(-100%)} }
  .pp-sidebar-open  { animation: pp-sidebar-in  0.42s cubic-bezier(0.22,1,0.36,1) both; }
  .pp-sidebar-close { animation: pp-sidebar-out 0.38s cubic-bezier(0.55,0,1,0.45) both; }

  /* ── Section stagger ── */
  @keyframes pp-section {
    from { opacity:0; transform:translateX(-16px); }
    to   { opacity:1; transform:translateX(0); }
  }
  .pp-section { animation: pp-section 0.45s cubic-bezier(0.22,1,0.36,1) both; }
  .pp-s1 { animation-delay: 0ms; }
  .pp-s2 { animation-delay: 80ms; }
  .pp-s3 { animation-delay: 160ms; }
  .pp-s4 { animation-delay: 240ms; }

  /* ── Overlay ── */
  @keyframes pp-overlay { from{opacity:0} to{opacity:1} }
  .pp-overlay { animation: pp-overlay 0.25s ease both; }

  /* ── Product card in ── */
  @keyframes pp-card-in {
    from { opacity:0; transform:translateY(36px) scale(0.96); }
    to   { opacity:1; transform:translateY(0) scale(1); }
  }
  .pp-card-in { animation: pp-card-in 0.55s cubic-bezier(0.22,1,0.36,1) both; }

  /* ── Spinner ── */
  @keyframes pp-spin { to{transform:rotate(360deg)} }
  @keyframes pp-ping { 75%,100%{transform:scale(2);opacity:0} }
  .pp-spin { animation: pp-spin 0.9s linear infinite; }
  .pp-ping { animation: pp-ping 1.4s cubic-bezier(0,0,0.2,1) infinite; }

  /* ── Loading text ── */
  @keyframes pp-pulse { 0%,100%{opacity:1} 50%{opacity:.4} }
  .pp-pulse { animation: pp-pulse 1.5s ease-in-out infinite; }

  /* ── Empty state bounce ── */
  @keyframes pp-bob { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
  .pp-bob { animation: pp-bob 2.8s ease-in-out infinite; }

  /* ── Floating FAB ── */
  @keyframes pp-fab-float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
  .pp-fab { animation: pp-fab-float 3s ease-in-out infinite; }

  /* ── Filter btn hover bar ── */
  .pp-filter-btn { position:relative; overflow:hidden; }
  .pp-filter-btn::after {
    content:''; position:absolute; inset:0;
    background:linear-gradient(135deg,rgba(255,255,255,0.15),transparent);
    opacity:0; transition:opacity 0.3s;
  }
  .pp-filter-btn:hover::after { opacity:1; }

  /* ── Range thumb ── */
  input[type=range].pp-range { height:6px; }
  input[type=range].pp-range::-webkit-slider-thumb {
    width:20px; height:20px;
    border-radius:50%; cursor:pointer;
    background: linear-gradient(135deg,#f59e0b,#10b981);
    box-shadow:0 2px 8px rgba(245,158,11,0.5);
    transition:transform 0.2s;
    -webkit-appearance:none;
  }
  input[type=range].pp-range::-webkit-slider-thumb:hover { transform:scale(1.3); }

  /* ── Radio / checkbox accent ── */
  .pp-radio:checked, .pp-check:checked { accent-color:#6366f1; }

  /* ── Category row highlight ── */
  .pp-cat-row { transition:background 0.2s, border-color 0.2s, transform 0.15s; }
  .pp-cat-row:hover { transform:translateX(4px); }
  .pp-cat-row.active { transform:translateX(6px); }

  /* ── Sidebar section title ── */
  .pp-sec-title {
    font-family: 'Outfit', sans-serif;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    font-size: 0.72rem;
  }

  /* ── Page title ── */
  .pp-title {
    font-family: 'Playfair Display', serif;
    font-weight: 900;
    letter-spacing: -0.02em;
    line-height: 1.05;
  }

  /* ── Count badge ── */
  .pp-count {
    font-family: 'Outfit', sans-serif;
    font-size: 0.82rem;
    font-weight: 300;
    opacity: 0.65;
    letter-spacing: 0.02em;
  }

  /* ── Scrollbar in sidebar ── */
  .pp-scroll::-webkit-scrollbar { width:4px; }
  .pp-scroll::-webkit-scrollbar-track { background:transparent; }
  .pp-scroll::-webkit-scrollbar-thumb { background:rgba(99,102,241,0.3); border-radius:4px; }
`;

export default function ProductsPage() {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const categoryFromURL = searchParams.get("category");
  const subFromURL = searchParams.get("subCategory") || searchParams.get("sub");
  const audienceFromURL = searchParams.get("audience");

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [sidebarClosing, setSidebarClosing] = useState(false);
  const [priceRange, setPriceRange] = useState(200000);
  const [selectedCategory, setSelectedCategory] = useState(categoryFromURL || "All Products");
  const [selectedRating, setSelectedRating] = useState(null);
  const [selectedBrands, setSelectedBrands] = useState([]);

  const categories = [
    "All Products", "Mobiles", "Laptops", "Headphones", "Cameras",
    "Gaming", "Accessories", "Fashion", "Groceries",
    "Beauty & Personal Care", "Home & Kitchen", "Furniture", "Baby & Kids",
  ];
  const brands = ["Apple", "Samsung", "Sony", "Dell"];
  const SUB_TO_PARENT = {
    Mobiles: "Electronics",
    Laptops: "Electronics",
    Headphones: "Electronics",
    Cameras: "Electronics",
    Gaming: "Electronics",
    Accessories: "Electronics",
    "Fruits & Vegetables": "Groceries",
    Snacks: "Groceries",
    Beverages: "Groceries",
    Men: "Fashion",
    Women: "Fashion",
    Children: "Fashion",
    Appliances: "Home & Kitchen",
    Cookware: "Home & Kitchen",
    Furniture: "Home & Kitchen",
  };

  /* ── inject CSS ── */
  useEffect(() => {
    const tag = document.createElement("style");
    tag.textContent = css;
    document.head.appendChild(tag);
    return () => document.head.removeChild(tag);
  }, []);

  useEffect(() => {
    fetchProducts();
    // eslint-disable-next-line
  }, [categoryFromURL, selectedCategory, subFromURL, audienceFromURL]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      // Primary attempt: use the selected category as-is
      const paramsPrimary = {};
      if (selectedCategory && selectedCategory !== "All Products") {
        paramsPrimary.category = selectedCategory;
      }
      if (subFromURL) paramsPrimary.subCategory = subFromURL;
      if (audienceFromURL) paramsPrimary.audience = audienceFromURL;

      const { data: primary } = await getAllProducts(paramsPrimary);
      let items = primary.products || [];

      // Fallback attempt: if selectedCategory is actually a known subcategory,
      // query parent category + subCategory explicitly
      if (
        items.length === 0 &&
        selectedCategory &&
        selectedCategory !== "All Products"
      ) {
        const parent = SUB_TO_PARENT[selectedCategory];
        if (parent) {
          const paramsSecondary = {
            category: parent,
            subCategory: subFromURL || selectedCategory,
          };
          if (audienceFromURL) paramsSecondary.audience = audienceFromURL;
          const { data: secondary } = await getAllProducts(paramsSecondary);
          items = secondary.products || [];
        }
      }

      setProducts(items);
    } catch (error) {
      console.error("Failed to fetch products:", error);
    } finally {
      setLoading(false);
    }
  };

  const detectBrand = (p) => {
    const s = `${p.title || ""} ${p.description || ""}`.toLowerCase();
    if (s.includes("apple")) return "Apple";
    if (s.includes("samsung")) return "Samsung";
    if (s.includes("sony")) return "Sony";
    if (s.includes("dell")) return "Dell";
    return p.brand || "";
  };
  const filteredProducts = products.filter((p) => {
    const matchPrice = p.price <= priceRange;
    const matchRating = !selectedRating || (p.ratings && p.ratings >= selectedRating);
    const pb = detectBrand(p);
    const matchBrand = selectedBrands.length === 0 || (pb && selectedBrands.includes(pb));
    return matchPrice && matchRating && matchBrand;
  });

  const clearAllFilters = () => {
    setSelectedCategory("All Products");
    setPriceRange(200000);
    setSelectedRating(null);
    setSelectedBrands([]);
  };

  const activeFiltersCount =
    (selectedCategory !== "All Products" ? 1 : 0) +
    (selectedRating ? 1 : 0) +
    selectedBrands.length;

  /* ── Close sidebar with exit animation ── */
  const closeFilter = () => {
    setSidebarClosing(true);
    setTimeout(() => { setIsFilterOpen(false); setSidebarClosing(false); }, 360);
  };

  return (
    <div
      className="relative overflow-hidden bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white min-h-screen"
      style={{ fontFamily: "'Outfit', sans-serif" }}
    >
      {/* ── Inject fonts + keyframes ── */}
      {/* (already injected via useEffect) */}

      {/* ── Decorative background ── */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {/* SVG dot grid */}
        <svg className="pp-grid absolute inset-0 w-full h-full" style={{ opacity: 0.04 }}>
          <defs>
            <pattern id="pp-dots" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1.5" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#pp-dots)" className="text-indigo-500 dark:text-indigo-300" />
        </svg>

        {/* Orbs */}
        <div className="pp-orb pp-orb1" style={{
          width: 560, height: 560, top: "5%", right: "10%",
          background: "radial-gradient(circle, rgba(245,158,11,0.15) 0%, transparent 65%)",
          filter: "blur(70px)",
        }} />
        <div className="pp-orb pp-orb2" style={{
          width: 480, height: 480, bottom: "8%", left: "5%",
          background: "radial-gradient(circle, rgba(16,185,129,0.12) 0%, transparent 65%)",
          filter: "blur(70px)",
        }} />
        <div className="pp-orb pp-orb3" style={{
          width: 320, height: 320, top: "45%", left: "40%",
          background: "radial-gradient(circle, rgba(99,102,241,0.1) 0%, transparent 65%)",
          filter: "blur(60px)",
        }} />
      </div>

      {/* ── Header ── */}
      <div
        className="relative z-10 border-b border-gray-200/70 dark:border-gray-800/70"
        style={{
          background: "rgba(255,255,255,0.75)",
          backdropFilter: "blur(20px)",
        }}
      >
        <div
          className="dark:block hidden absolute inset-0"
          style={{ background: "rgba(3,7,18,0.75)" }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="flex items-end justify-between gap-4">
            <div className="pp-head-in">
              <p className="pp-sec-title text-amber-600 dark:text-amber-400 mb-1">
                Browse
              </p>
              <h1 className="pp-title text-3xl sm:text-4xl md:text-5xl text-gray-900 dark:text-white">
                {selectedCategory === "All Products" ? "All Products" : selectedCategory}
              </h1>
              <p className="pp-count mt-2 text-gray-500 dark:text-gray-400">
                {loading ? "Fetching items…" : `${filteredProducts.length} items`}
              </p>
            </div>

            {/* Desktop filter button */}
            <button
              onClick={() => setIsFilterOpen(true)}
              className="pp-filter-btn hidden sm:inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95"
              style={{
                background: "linear-gradient(135deg, #f59e0b 0%, #10b981 100%)",
                boxShadow: "0 4px 20px rgba(245,158,11,0.35)",
              }}
            >
              <Filter size={18} />
              Filters
              {activeFiltersCount > 0 && (
                <span
                  className="ml-1 px-2 py-0.5 rounded-full text-xs font-bold"
                  style={{ background: "rgba(0,0,0,0.2)" }}
                >
                  {activeFiltersCount}
                </span>
              )}
            </button>
          </div>

          {/* Active filter chips */}
          {activeFiltersCount > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {selectedCategory !== "All Products" && (
                <span
                  className="pp-chip-in inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium"
                  style={{ background: "rgba(245,158,11,0.12)", color: "#d97706", border: "1px solid rgba(245,158,11,0.3)" }}
                >
                  <Tag size={13} />
                  {selectedCategory}
                  <X size={13} className="cursor-pointer hover:opacity-70 transition-opacity" onClick={() => setSelectedCategory("All Products")} />
                </span>
              )}
              {selectedRating && (
                <span
                  className="pp-chip-in inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium"
                  style={{ background: "rgba(99,102,241,0.1)", color: "#818cf8", border: "1px solid rgba(99,102,241,0.25)", animationDelay: "40ms" }}
                >
                  <Star size={13} />
                  {selectedRating}★ & up
                  <X size={13} className="cursor-pointer hover:opacity-70 transition-opacity" onClick={() => setSelectedRating(null)} />
                </span>
              )}
              {selectedBrands.map((brand, i) => (
                <span
                  key={brand}
                  className="pp-chip-in inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium"
                  style={{ background: "rgba(16,185,129,0.1)", color: "#10b981", border: "1px solid rgba(16,185,129,0.25)", animationDelay: `${(i + 2) * 40}ms` }}
                >
                  {brand}
                  <X size={13} className="cursor-pointer hover:opacity-70 transition-opacity" onClick={() => setSelectedBrands(prev => prev.filter(b => b !== brand))} />
                </span>
              ))}
              <button
                onClick={clearAllFilters}
                className="pp-chip-in inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-sm font-medium transition-all hover:scale-105 active:scale-95"
                style={{ background: "rgba(239,68,68,0.1)", color: "#ef4444", border: "1px solid rgba(239,68,68,0.25)" }}
              >
                <X size={13} /> Clear All
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ── Mobile FAB ── */}
      <button
        className="pp-fab sm:hidden fixed bottom-6 right-6 z-30 p-4 text-white rounded-2xl shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95"
        onClick={() => setIsFilterOpen(true)}
        style={{
          background: "linear-gradient(135deg, #f59e0b, #10b981)",
          boxShadow: "0 8px 24px rgba(245,158,11,0.45)",
        }}
      >
        <Filter size={22} />
        {activeFiltersCount > 0 && (
          <span
            className="pp-ping absolute -top-1 -right-1 w-5 h-5 rounded-full text-xs font-bold flex items-center justify-center text-white"
            style={{ background: "#ef4444" }}
          >
            {activeFiltersCount}
          </span>
        )}
      </button>

      {/* ── Overlay ── */}
      {(isFilterOpen || sidebarClosing) && (
        <div
          className="pp-overlay fixed inset-0 z-40"
          style={{ background: "rgba(0,0,0,0.55)", backdropFilter: "blur(4px)" }}
          onClick={closeFilter}
        />
      )}

      {/* ── Sidebar ── */}
      {(isFilterOpen || sidebarClosing) && (
        <div
          className={`fixed top-0 left-0 h-full w-80 sm:w-96 z-50 overflow-y-auto pp-scroll ${sidebarClosing ? "pp-sidebar-close" : "pp-sidebar-open"}`}
          style={{
            background: "rgba(255,255,255,0.95)",
            backdropFilter: "blur(24px)",
            boxShadow: "8px 0 40px rgba(0,0,0,0.15)",
          }}
        >
          {/* Dark mode overlay inside sidebar */}
          <div
            className="dark:block hidden absolute inset-0 pointer-events-none"
            style={{ background: "rgba(3,7,18,0.92)" }}
          />

          <div className="relative z-10 p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-6 pb-5 border-b border-gray-200/80 dark:border-gray-700/80">
              <div className="flex items-center gap-3">
                <div
                  className="p-2 rounded-xl"
                  style={{ background: "linear-gradient(135deg,#f59e0b,#10b981)" }}
                >
                  <Filter className="text-white" size={18} />
                </div>
                <span className="pp-title text-2xl text-gray-900 dark:text-white">Filters</span>
              </div>
              <button
                className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors active:scale-95"
                onClick={closeFilter}
              >
                <X size={22} />
              </button>
            </div>

            {/* Clear all */}
            {activeFiltersCount > 0 && (
              <button
                onClick={clearAllFilters}
                className="w-full mb-5 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all hover:scale-[1.02] active:scale-95"
                style={{ background: "rgba(239,68,68,0.08)", color: "#ef4444", border: "1px solid rgba(239,68,68,0.2)" }}
              >
                Clear All Filters ({activeFiltersCount})
              </button>
            )}

            {/* ── Categories ── */}
            <div className="mb-7 pp-section pp-s1">
              <p className="pp-sec-title text-amber-500 dark:text-amber-400 mb-3">Categories</p>
              <div className="space-y-1 max-h-64 overflow-y-auto pr-1 pp-scroll">
                {categories.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <label
                      key={cat}
                      className={`pp-cat-row flex items-center p-2.5 rounded-lg cursor-pointer ${active ? "active" : ""}`}
                      style={{
                        background: active ? "rgba(245,158,11,0.1)" : "transparent",
                        border: active ? "1px solid rgba(245,158,11,0.4)" : "1px solid transparent",
                      }}
                    >
                      <input
                        type="radio"
                        className="pp-radio mr-3 w-4 h-4"
                        checked={active}
                        onChange={() => setSelectedCategory(cat)}
                      />
                      <span className="text-sm font-medium text-gray-800 dark:text-gray-200">{cat}</span>
                      {active && (
                        <span
                          className="ml-auto w-2 h-2 rounded-full"
                          style={{ background: "#f59e0b" }}
                        />
                      )}
                    </label>
                  );
                })}
              </div>
            </div>

            {/* ── Price Range ── */}
            <div className="mb-7 pp-section pp-s2">
              <p className="pp-sec-title text-emerald-500 dark:text-emerald-400 mb-3">Price Range</p>
              <div
                className="p-4 rounded-xl"
                style={{ background: "rgba(16,185,129,0.06)", border: "1px solid rgba(16,185,129,0.15)" }}
              >
                <input
                  type="range" min="0" max="200000"
                  value={priceRange}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="pp-range w-full appearance-none rounded-full cursor-pointer"
                  style={{
                    height: 6,
                    background: `linear-gradient(to right, #10b981 0%, #10b981 ${priceRange / 2000}%, #e5e7eb ${priceRange / 2000}%, #e5e7eb 100%)`,
                  }}
                />
                <div className="flex justify-between items-center mt-3">
                  <span className="text-xs text-gray-500 dark:text-gray-400">₹0</span>
                  <span
                    className="px-3 py-1 rounded-full text-sm font-bold"
                    style={{ background: "rgba(16,185,129,0.15)", color: "#10b981" }}
                  >
                    ₹{priceRange.toLocaleString()}
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">₹2L</span>
                </div>
              </div>
            </div>

            {/* ── Ratings ── */}
            <div className="mb-7 pp-section pp-s3">
              <p className="pp-sec-title text-indigo-500 dark:text-indigo-400 mb-3">Customer Rating</p>
              <div className="space-y-1">
                {[5, 4, 3, 2, 1].map((rate) => {
                  const active = selectedRating === rate;
                  return (
                    <label
                      key={rate}
                      className="pp-cat-row flex items-center p-2.5 rounded-lg cursor-pointer"
                      style={{
                        background: active ? "rgba(99,102,241,0.1)" : "transparent",
                        border: active ? "1px solid rgba(99,102,241,0.35)" : "1px solid transparent",
                      }}
                    >
                      <input
                        type="radio"
                        className="pp-radio mr-3 w-20 h-20"
                        checked={active}
                        onChange={() => setSelectedRating(rate)}
                      />
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={14}
                            className={i < rate ? "" : "text-gray-300 dark:text-gray-600"}
                            style={i < rate ? { fill: "#f59e0b", color: "#f59e0b" } : {}}
                          />
                        ))}
                        <span className="ml-1.5 text-xs text-gray-500 dark:text-gray-400">& up</span>
                      </div>
                      {active && (
                        <span className="ml-auto w-2 h-2 rounded-full" style={{ background: "#818cf8" }} />
                      )}
                    </label>
                  );
                })}
              </div>
            </div>

            {/* ── Brands ── */}
            <div className="mb-4 pp-section pp-s4">
              <p className="pp-sec-title text-purple-500 dark:text-purple-400 mb-3">Brands</p>
              <div className="space-y-1">
                {brands.map((brand) => {
                  const active = selectedBrands.includes(brand);
                  return (
                    <label
                      key={brand}
                      className="pp-cat-row flex items-center p-2.5 rounded-lg cursor-pointer"
                      style={{
                        background: active ? "rgba(139,92,246,0.1)" : "transparent",
                        border: active ? "1px solid rgba(139,92,246,0.3)" : "1px solid transparent",
                      }}
                    >
                      <input
                        type="checkbox"
                        className="pp-check mr-3 w-4 h-4 rounded"
                        checked={active}
                        onChange={() =>
                          setSelectedBrands(prev =>
                            prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
                          )
                        }
                      />
                      <span className="text-sm font-medium text-gray-800 dark:text-gray-200">{brand}</span>
                      {active && (
                        <span className="ml-auto w-2 h-2 rounded-full" style={{ background: "#8b5cf6" }} />
                      )}
                    </label>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Products Grid ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-40 gap-6">
            <div className="relative w-20 h-20">
              <div
                className="pp-spin absolute inset-0 rounded-full"
                style={{
                  border: "3px solid transparent",
                  borderTopColor: "#f59e0b",
                  borderRightColor: "#10b981",
                }}
              />
              <div
                className="pp-ping absolute inset-2 rounded-full"
                style={{ background: "rgba(245,158,11,0.15)" }}
              />
            </div>
            <p className="pp-pulse pp-count text-gray-500 dark:text-gray-400 text-base">
              Loading products…
            </p>
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
            {filteredProducts.map((product, index) => (
              <div
                key={product._id}
                className="pp-card-in"
                style={{ animationDelay: `${Math.min(index * 45, 600)}ms` }}
              >
                <ProductCard item={product} />
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-40 gap-4">
            <div className="pp-bob w-24 h-24 rounded-3xl flex items-center justify-center"
              style={{ background: "rgba(245,158,11,0.08)", border: "2px dashed rgba(245,158,11,0.25)" }}
            >
              <Package size={44} style={{ color: "#f59e0b", opacity: 0.6 }} />
            </div>
            <h3 className="pp-title text-2xl text-gray-900 dark:text-white mt-2">Nothing here</h3>
            <p className="pp-count text-gray-500 dark:text-gray-400 text-sm">Try adjusting your filters</p>
            <button
              onClick={clearAllFilters}
              className="mt-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:scale-105 active:scale-95"
              style={{ background: "linear-gradient(135deg,#f59e0b,#10b981)", boxShadow: "0 4px 16px rgba(245,158,11,0.3)" }}
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
