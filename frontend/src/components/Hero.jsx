import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  Truck,
  CreditCard,
  ChevronLeft,
  ChevronRight,
  Sparkles
} from 'lucide-react';

import electronics from "../assets/electronics1.png";
import fashion from "../assets/fashion.png";
import sneakers from "../assets/sneakers.png";
import gaming from "../assets/gaming.png";
import wearable from "../assets/wearables.png";
import cosmeticss from "../assets/cosmetics.png";

const slides = [
  {
    badge: 'NEW ARRIVAL',
    title: 'Latest Electronics & Gadgets',
    description:
      'Discover cutting-edge electronics including headphones, speakers, and smart devices designed for modern lifestyles.',
    image: electronics,
    bg: 'from-blue-50 via-indigo-50 to-purple-50 dark:from-slate-900 dark:via-slate-800 dark:to-indigo-950',
    accent: 'from-blue-500 to-indigo-600'
  },
  {
    badge: 'TRENDING',
    title: 'Stylish Fashion Collection',
    description:
      'Upgrade your wardrobe with trendy outfits, premium fabrics, and styles perfect for every occasion.',
    image: fashion,
    bg: 'from-purple-50 via-pink-50 to-rose-50 dark:from-purple-950 dark:via-pink-900 dark:to-rose-950',
    accent: 'from-purple-500 to-pink-600'
  },
  {
    badge: 'LIMITED EDITION',
    title: 'Premium Sneakers',
    description:
      'Step into comfort and style with our exclusive sneaker collection made for everyday wear and performance.',
    image: sneakers,
    bg: 'from-orange-50 via-amber-50 to-yellow-50 dark:from-orange-950 dark:via-amber-900 dark:to-yellow-950',
    accent: 'from-orange-500 to-amber-600'
  },
  {
    badge: 'GAMER ZONE',
    title: 'Ultimate Gaming Gear',
    description:
      'Experience immersive gameplay with high-performance gaming accessories built for speed, power, and precision.',
    image: gaming,
    bg: 'from-teal-50 via-cyan-50 to-blue-50 dark:from-teal-950 dark:via-cyan-900 dark:to-blue-950',
    accent: 'from-teal-500 to-cyan-600'
  },
  {
    badge: 'SMART LIVING',
    title: 'Wearable Smart Devices',
    description:
      'Track fitness, monitor health, and stay connected with advanced wearable technology for daily life.',
    image: wearable,
    bg: 'from-green-50 via-emerald-50 to-teal-50 dark:from-green-950 dark:via-emerald-900 dark:to-teal-950',
    accent: 'from-green-500 to-emerald-600'
  },
  {
    badge: 'BEAUTY PICKS',
    title: 'Beauty & Cosmetics',
    description:
      'Explore premium cosmetics and skincare products crafted to enhance your natural beauty and confidence.',
    image: cosmeticss,
    bg: 'from-rose-50 via-pink-50 to-fuchsia-50 dark:from-rose-950 dark:via-pink-900 dark:to-fuchsia-950',
    accent: 'from-rose-500 to-pink-600'
  }
];

const HeroCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [direction, setDirection] = useState('next');

  useEffect(() => {
    const interval = setInterval(() => {
      setDirection('next');
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleNext = () => {
    if (isAnimating) return;
    setDirection('next');
    setIsAnimating(true);
    setCurrentSlide((p) => (p + 1) % slides.length);
    setTimeout(() => setIsAnimating(false), 700);
  };

  const handlePrev = () => {
    if (isAnimating) return;
    setDirection('prev');
    setIsAnimating(true);
    setCurrentSlide((p) => (p - 1 + slides.length) % slides.length);
    setTimeout(() => setIsAnimating(false), 700);
  };

  return (
    <div className="relative w-full min-h-[40vh] overflow-hidden">
      
      {/* Animated Background with Gradient */}
      <div 
        className={`absolute inset-0 bg-gradient-to-br ${slides[currentSlide].bg} transition-all duration-1000`}
      >
        {/* Decorative Circles */}
        <div className="absolute top-20 right-20 w-72 h-72 bg-white/20 dark:bg-white/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-white/10 dark:bg-white/5 rounded-full blur-3xl animate-pulse delay-700"></div>
      </div>

      <div className="relative container mx-auto px-6 lg:px-20 min-h-[90vh] flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">

          {/* LEFT SIDE - Text Content */}
          <div 
            className={`space-y-7 order-2 lg:order-1 ${
              direction === 'next' 
                ? 'animate-[slideInLeft_0.7s_ease-out]' 
                : 'animate-[slideInRight_0.7s_ease-out]'
            }`}
            key={`content-${currentSlide}`}
          >
            {/* Badge with gradient */}
            <div className="inline-flex items-center gap-2">
              <span className={`inline-block bg-gradient-to-r ${slides[currentSlide].accent} text-white px-5 py-2 rounded-full text-xs font-bold tracking-wider shadow-lg animate-[bounce_2s_ease-in-out_infinite]`}>
                <Sparkles className="w-3 h-3 inline mr-1" />
                {slides[currentSlide].badge}
              </span>
            </div>

            {/* Title with gradient text */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-gray-900 dark:text-white leading-tight">
              <span className={`bg-gradient-to-r ${slides[currentSlide].accent} bg-clip-text text-transparent`}>
                {slides[currentSlide].title.split(' ')[0]}
              </span>{' '}
              {slides[currentSlide].title.split(' ').slice(1).join(' ')}
            </h1>

            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-lg leading-relaxed">
              {slides[currentSlide].description}
            </p>

            {/* CTA Buttons */}
            <div className="flex gap-4 flex-wrap pt-2">
              <button className={`bg-gradient-to-r ${slides[currentSlide].accent} hover:shadow-2xl hover:scale-105 transform transition-all duration-300 text-white px-10 py-4 rounded-full font-bold text-lg shadow-xl`}>
                Shop Now
              </button>
              <button className="border-2 border-gray-300 dark:border-gray-600 hover:border-gray-900 dark:hover:border-white px-8 py-4 rounded-full text-gray-800 dark:text-gray-200 font-semibold hover:bg-white/50 dark:hover:bg-white/10 transition-all duration-300">
                Learn More
              </button>
            </div>

            {/* Features */}
            <div className="flex gap-8 text-sm text-gray-600 dark:text-gray-400 pt-6 flex-wrap">
              <div className="flex items-center gap-2 group cursor-pointer">
                <div className="p-2 bg-white dark:bg-gray-800 rounded-full shadow-md group-hover:shadow-lg transition-shadow">
                  <ShieldCheck className="w-4 h-4 text-green-600" />
                </div>
                <span className="font-medium">2-Year Warranty</span>
              </div>
              <div className="flex items-center gap-2 group cursor-pointer">
                <div className="p-2 bg-white dark:bg-gray-800 rounded-full shadow-md group-hover:shadow-lg transition-shadow">
                  <CreditCard className="w-4 h-4 text-blue-600" />
                </div>
                <span className="font-medium">Secure Checkout</span>
              </div>
              <div className="flex items-center gap-2 group cursor-pointer">
                <div className="p-2 bg-white dark:bg-gray-800 rounded-full shadow-md group-hover:shadow-lg transition-shadow">
                  <Truck className="w-4 h-4 text-purple-600" />
                </div>
                <span className="font-medium">Free Shipping</span>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE - Image */}
          <div 
            className={`h-[350px] sm:h-[450px] lg:h-[650px] order-1 lg:order-2 flex justify-center lg:justify-end ${
              direction === 'next' 
                ? 'animate-[slideInRight_0.7s_ease-out]' 
                : 'animate-[slideInLeft_0.7s_ease-out]'
            }`}
            key={`image-${currentSlide}`}
          >
            <div className="relative">
              {/* Glow effect behind image */}
              <div className={`absolute inset-0 bg-gradient-to-r ${slides[currentSlide].accent} opacity-30 blur-3xl scale-110 animate-pulse`}></div>
              
              <img
                src={slides[currentSlide].image}
                alt={slides[currentSlide].title}
                className="relative w-full h-full object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

        </div>
      </div>

     

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              if (index !== currentSlide) {
                setDirection(index > currentSlide ? 'next' : 'prev');
                setCurrentSlide(index);
              }
            }}
            className={`transition-all duration-300 rounded-full ${
              index === currentSlide
                ? 'w-12 h-3 bg-gradient-to-r ' + slides[currentSlide].accent
                : 'w-3 h-3 bg-white/50 dark:bg-gray-600 hover:bg-white/80 dark:hover:bg-gray-400'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Custom Animations */}
      <style>{`
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-100px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(100px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
};

export default HeroCarousel;