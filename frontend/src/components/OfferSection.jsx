import React, { useState, useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-creative";
import { Autoplay, Pagination, EffectCreative } from "swiper/modules";
import { useTheme } from "../Context/ThemeContext";
import axios from "../api/axios";

import electronicsLight from "../assets/elect-light.png";
import fashionLight     from "../assets/fashion-light.png";
import groceryLight     from "../assets/gross-light.png";
import electronicsDark  from "../assets/elect-dark.jpg";
import fashionDark      from "../assets/fashion-dark.jpg";
import groceryDark      from "../assets/gross-dark.png";

/* ─── COUNTDOWN UNIT BOX ─── */
const TimeBox = ({ value, label }) => (
  <div className="flex flex-col items-center">
    <div
      className="relative w-16 h-16 flex items-center justify-center rounded-xl font-bold text-2xl text-white overflow-hidden"
      style={{
        background: "rgba(255,255,255,0.12)",
        backdropFilter: "blur(12px)",
        boxShadow: "0 4px 24px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.2)",
      }}
    >
      <span className="z-10 tabular-nums">{String(value ?? 0).padStart(2, "0")}</span>
      {/* Flip line */}
      <div
        className="absolute left-0 right-0 h-px"
        style={{ top: "50%", background: "rgba(0,0,0,0.2)" }}
      />
    </div>
    <span className="text-xs font-semibold uppercase tracking-widest mt-1 text-white/70">
      {label}
    </span>
  </div>
);

const Sep = () => (
  <span className="text-white/50 text-2xl font-light self-start mt-3">:</span>
);

/* ─── SMART COUNTDOWN / COMING SOON ─── */
const SmartTimer = ({ startDate, targetDate, nowMs }) => {
  const now = nowMs ?? Date.now();
  const isComingSoon = startDate && now < startDate;
  const activeTarget = isComingSoon ? startDate : targetDate;

  const [timeLeft, setTimeLeft] = useState({});

  useEffect(() => {
    const calc = () => {
      if (!activeTarget) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      const distance = activeTarget - (nowMs ?? Date.now());
      if (distance <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      setTimeLeft({
        days:    Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours:   Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    };
    calc();
    const id = setInterval(calc, 1000);
    return () => clearInterval(id);
  }, [activeTarget, nowMs]);

  const startDateStr = startDate
    ? new Date(startDate).toLocaleDateString(undefined, {
        day: "numeric", month: "long", year: "numeric",
      })
    : null;

  return (
    <div className="mt-5 flex flex-col items-center gap-2">
      {isComingSoon ? (
        <>
          {/* Coming Soon badge */}
          <div
            className="flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold tracking-widest uppercase mb-1"
            style={{
              background: "rgba(251,191,36,0.2)",
              border: "1px solid rgba(251,191,36,0.5)",
              color: "#fbbf24",
            }}
          >
            <span className="relative flex h-2 w-2">
              <span
                className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                style={{ background: "#fbbf24" }}
              />
              <span
                className="relative inline-flex rounded-full h-2 w-2"
                style={{ background: "#fbbf24" }}
              />
            </span>
            Coming Soon
          </div>

          {startDateStr && (
            <p className="text-white/60 text-sm mb-2">
              Offer starts on{" "}
              <span className="text-white font-semibold">{startDateStr}</span>
            </p>
          )}

          <p className="text-white/50 text-xs uppercase tracking-widest mb-1">
            Starts in
          </p>
        </>
      ) : (
        <p className="text-white/70 text-xs uppercase tracking-widest mb-1">
          Ends in
        </p>
      )}

      <div className="flex items-center gap-3">
        <TimeBox value={timeLeft.days}    label="Days" />
        <Sep />
        <TimeBox value={timeLeft.hours}   label="Hrs" />
        <Sep />
        <TimeBox value={timeLeft.minutes} label="Min" />
        <Sep />
        <TimeBox value={timeLeft.seconds} label="Sec" />
      </div>
    </div>
  );
};

/* ─── SLIDE CONTENT ─── */
const SlideContent = ({ slide, nowMs }) => {
  const isComingSoon = slide.startDate && (nowMs ?? Date.now()) < slide.startDate;

  return (
    <div
      className="absolute inset-0 flex flex-col justify-center items-center text-white text-center px-6"
      style={{ animation: "slideContentIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards" }}
    >
      {/* Category / Tag badge */}
      <span
        className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4"
        style={{
          background: isComingSoon ? "rgba(251,191,36,0.25)" : "rgba(34,197,94,0.25)",
          border: `1px solid ${isComingSoon ? "rgba(251,191,36,0.5)" : "rgba(34,197,94,0.5)"}`,
          color: isComingSoon ? "#fbbf24" : "#4ade80",
        }}
      >
        {slide.tag} · {slide.category}
      </span>

      {/* Title */}
      <h1
        className="text-5xl md:text-6xl font-black mb-1 leading-tight"
        style={{
          background: "linear-gradient(135deg, #ffffff 0%, rgba(255,255,255,0.7) 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        {slide.title}
      </h1>

      {/* Discount pill */}
      <div
        className="text-lg font-bold px-5 py-1 rounded-full mt-2"
        style={{
          background: isComingSoon
            ? "linear-gradient(90deg, #f59e0b, #ef4444)"
            : "linear-gradient(90deg, #22c55e, #3b82f6)",
          color: "white",
        }}
      >
        {slide.discount}
      </div>

      {/* Smart Timer */}
      <SmartTimer startDate={slide.startDate} targetDate={slide.targetDate} nowMs={nowMs} />

      {/* CTA — hide when coming soon */}
      {!isComingSoon && (
        <button
          onClick={() => (window.location.href = slide.ctaLink)}
          className="mt-5 px-7 py-3 rounded-full font-bold text-sm uppercase tracking-widest transition-all duration-300"
          style={{
            background: "rgba(255,255,255,0.15)",
            border: "1px solid rgba(255,255,255,0.4)",
            backdropFilter: "blur(8px)",
            color: "white",
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = "white";
            e.currentTarget.style.color = "#111";
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = "rgba(255,255,255,0.15)";
            e.currentTarget.style.color = "white";
          }}
        >
          Grab Deal Now →
        </button>
      )}
    </div>
  );
};

/* ─── MAIN OFFER SECTION ─── */
const OfferSection = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const [slides, setSlides] = useState([]);
  const swiperRef = useRef(null);
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const { data } = await axios.get("/offers");
        if (!alive) return;
        const list = (data.offers || []).map(o => ({
          category:   o.category   || "Offer",
          title:      o.title      || "",
          discount:   o.discount   || "",
          tag:        o.tag        || "Sale",
          img:        o.img        || (isDark ? electronicsDark : electronicsLight),
          // startDate: null means "already live"
          startDate:  o.startDate  ? new Date(o.startDate).getTime()  : null,
          targetDate: o.targetDate ? new Date(o.targetDate).getTime() : new Date("2025-12-31").getTime(),
          ctaLink:    o.ctaLink    || "/shop",
        }));
        if (list.length) { setSlides(list); return; }
      } catch (_) {}

      // Fallback slides — Fashion is "coming soon" as a demo
      if (alive)
        setSlides([
          {
            category:   "Electronics",
            title:      "Up to 50% OFF",
            discount:   "50% OFF",
            tag:        "Tech Sale",
            img:        isDark ? electronicsDark : electronicsLight,
            startDate:  null,
            targetDate: new Date("2025-12-16").getTime(),
            ctaLink:    "/shop",
          },
          {
            category:   "Fashion",
            title:      "Flat 60% OFF",
            discount:   "60% OFF",
            tag:        "Fashion Week",
            img:        isDark ? fashionDark : fashionLight,
            startDate:  new Date("2026-03-01").getTime(), // ← coming soon demo
            targetDate: new Date("2026-03-15").getTime(),
            ctaLink:    "/shop",
          },
          {
            category:   "Grocery",
            title:      "Save 40% Today",
            discount:   "40% OFF",
            tag:        "Fresh Picks",
            img:        isDark ? groceryDark : groceryLight,
            startDate:  null,
            targetDate: new Date("2025-12-20").getTime(),
            ctaLink:    "/shop",
          },
        ]);
    })();
    return () => { alive = false; };
  }, [isDark]);

  // tick every second to refresh "coming soon" → "live" transitions
  useEffect(() => {
    const id = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      <style>{`
        @keyframes slideContentIn {
          from { opacity: 0; transform: translateY(28px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>

      <div
        id="offers"
        className="scroll-mt-24 w-full h-[460px] mt-3 mb-5 relative overflow-hidden rounded-2xl"
      >
        <Swiper
          onSwiper={s => { swiperRef.current = s; }}
          modules={[Autoplay, Pagination, EffectCreative]}
          effect="creative"
          creativeEffect={{
            prev: {
              shadow: true,
              translate: ["-110%", 0, -200],
              rotate: [0, 0, -8],
            },
            next: {
              shadow: true,
              translate: ["110%", 0, -200],
              rotate: [0, 0, 8],
            },
          }}
          speed={900}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          loop
          pagination={{ clickable: true }}
          className="h-full"
        >
          {slides.map((slide, index) => (
            <SwiperSlide key={index} className="relative overflow-hidden">
              {/* Background image */}
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${slide.img})` }}
              />

              {/* Cinematic gradient overlay */}
              <div 
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.55) 100%)",
                }}
              />
              {/* Bottom vignette */}
              <div
                className="absolute inset-x-0 bottom-0 h-24"
                style={{ background: "linear-gradient(to top, rgba(0,0,0,0.5), transparent)" }}
              />

              <SlideContent slide={slide} nowMs={nowMs} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </>
  );
};

export default OfferSection;
