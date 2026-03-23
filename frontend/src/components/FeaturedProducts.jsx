import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { FiStar, FiTrendingUp, FiArrowRight, FiPackage } from "react-icons/fi";
import { getAllProducts } from "../api/product.api";

export default function FeaturedProducts() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  useEffect(() => {
    fetchFeatured();
  }, []);

  const fetchFeatured = async () => {
    try {
      setLoading(true);

      // Option 1: if backend supports featured filter
      const { data } = await getAllProducts({ featured: true });

      // Option 2: fallback → take first 6
      const products = data.products || [];
      setFeaturedProducts(products.slice(0, 6));

    } catch (error) {
      console.error("Failed to fetch featured products:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative w-full mt-8 sm:mt-10 md:mt-12 bg-gradient-to-b from-white via-gray-50 to-white dark:from-gray-900 dark:via-gray-850 dark:to-gray-900 py-12 sm:py-16 md:py-20 lg:py-24 overflow-hidden">
      
      {/* ANIMATED BACKGROUND ELEMENTS */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-gradient-to-br from-green-200/20 to-emerald-300/20 dark:from-green-500/10 dark:to-emerald-500/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-gradient-to-br from-blue-200/20 to-cyan-300/20 dark:from-blue-500/10 dark:to-cyan-500/10 rounded-full blur-3xl animate-float-delayed"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-br from-purple-200/10 to-pink-300/10 dark:from-purple-500/5 dark:to-pink-500/5 rounded-full blur-3xl animate-pulse-slow"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* HEADER SECTION */}
        <div className="text-center mb-10 sm:mb-12 md:mb-14 animate-slideDown">
          {/* PREMIUM BADGE */}
          <div className="inline-flex items-center gap-2.5 px-5 py-2.5 bg-gradient-to-r from-amber-50 via-yellow-50 to-amber-50 dark:from-amber-900/30 dark:via-yellow-900/30 dark:to-amber-900/30 border border-amber-200/50 dark:border-amber-800/50 rounded-full mb-5 shadow-sm backdrop-blur-sm transform hover:scale-105 transition-transform duration-300">
            <FiStar className="text-amber-600 dark:text-amber-500 animate-spin-slow" size={18} />
            <span className="text-sm font-bold text-amber-700 dark:text-amber-400 tracking-wide uppercase">
              Handpicked for You
            </span>
            <FiStar className="text-amber-600 dark:text-amber-500 animate-spin-slow" size={18} />
          </div>

          {/* MAIN TITLE */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-white mb-4 sm:mb-5 leading-tight">
            <span className="inline-block animate-fadeIn">Featured</span>{" "}
            <span className="inline-block bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 dark:from-green-400 dark:via-blue-400 dark:to-purple-400 text-transparent bg-clip-text animate-fadeIn animation-delay-200">
              Products
            </span>
          </h2>
          
          {/* SUBTITLE */}
          <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed animate-fadeIn animation-delay-400">
            Discover our most popular and trending items, carefully selected to bring you the best value
          </p>

          {/* DECORATIVE DIVIDER */}
          <div className="flex items-center justify-center gap-3 mt-8 animate-fadeIn animation-delay-600">
            <div className="h-1 w-12 sm:w-16 bg-gradient-to-r from-transparent via-green-500 to-green-600 dark:via-green-400 dark:to-green-500 rounded-full"></div>
            <div className="w-2 h-2 bg-green-600 dark:bg-green-500 rounded-full animate-ping"></div>
            <div className="w-2.5 h-2.5 bg-blue-600 dark:bg-blue-500 rounded-full animate-pulse"></div>
            <div className="w-2 h-2 bg-purple-600 dark:bg-purple-500 rounded-full animate-ping animation-delay-200"></div>
            <div className="h-1 w-12 sm:w-16 bg-gradient-to-l from-transparent via-blue-500 to-purple-600 dark:via-blue-400 dark:to-purple-500 rounded-full"></div>
          </div>
        </div>

        {/* STATS & INFO BAR */}
        {!loading && (
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mb-10 sm:mb-12 animate-slideUp">
            <div className="group flex items-center gap-2.5 px-5 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 hover:border-green-500 dark:hover:border-green-500">
              <FiTrendingUp className="text-green-600 dark:text-green-500 group-hover:animate-bounce" size={20} />
              <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                {featuredProducts.length} Trending Products
              </span>
            </div>
            
            <div className="group flex items-center gap-2.5 px-5 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 hover:border-yellow-500 dark:hover:border-yellow-500">
              <FiStar className="text-yellow-500 group-hover:animate-spin" size={20} />
              <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                Top Rated Items
              </span>
            </div>

            <div className="group flex items-center gap-2.5 px-5 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 hover:border-blue-500 dark:hover:border-blue-500">
              <FiPackage className="text-blue-600 dark:text-blue-500 group-hover:animate-bounce" size={20} />
              <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                Premium Quality
              </span>
            </div>
          </div>
        )}

        {/* PRODUCTS GRID */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 sm:py-24 md:py-28">
            {/* SPINNER */}
            <div className="relative">
              <div className="h-16 w-16 sm:h-20 sm:w-20 animate-spin rounded-full border-4 border-gray-200 dark:border-gray-700 border-t-green-600 dark:border-t-green-500"></div>
              <div className="absolute inset-0 h-16 w-16 sm:h-20 sm:w-20 animate-ping rounded-full border-4 border-green-600/20 dark:border-green-500/20"></div>
            </div>
            {/* LOADING TEXT */}
            <p className="mt-6 text-gray-600 dark:text-gray-400 font-medium animate-pulse">
              Loading amazing products...
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-7 lg:gap-8 mb-10 sm:mb-12 md:mb-14">
              {featuredProducts.map((item, index) => (
                <div
                  key={item._id}
                  className="group animate-fadeInUp"
                  style={{
                    animationDelay: `${index * 100}ms`,
                    animationFillMode: 'both'
                  }}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <div className={`transform transition-all duration-500 ${
                    hoveredIndex === index 
                      ? 'scale-105 -rotate-1' 
                      : 'scale-100 rotate-0'
                  }`}>
                    <ProductCard item={item} />
                  </div>
                </div>
              ))}
            </div>

            {/* EMPTY STATE */}
            {featuredProducts.length === 0 && (
              <div className="text-center py-16 sm:py-20">
                <div className="inline-flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 bg-gray-100 dark:bg-gray-800 rounded-full mb-4">
                  <FiPackage className="text-gray-400 dark:text-gray-600" size={40} />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  No Featured Products Yet
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Check back soon for amazing deals!
                </p>
              </div>
            )}
          </>
        )}

        {/* CTA SECTION */}
        {!loading && featuredProducts.length > 0 && (
          <div className="text-center space-y-5 animate-slideUp">
            {/* PRIMARY CTA */}
            <Link
              to="/shop"
              className="group inline-flex items-center gap-3 px-8 sm:px-10 py-4 sm:py-5 bg-gradient-to-r from-green-600 via-green-600 to-blue-600 hover:from-green-700 hover:via-green-700 hover:to-blue-700 text-white rounded-full font-bold text-base sm:text-lg shadow-xl hover:shadow-2xl transform hover:scale-110 transition-all duration-300 relative overflow-hidden"
            >
              {/* SHIMMER EFFECT */}
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
              
              <span className="relative">Explore All Products</span>
              <FiArrowRight className="relative group-hover:translate-x-2 transition-transform duration-300" size={20} />
            </Link>

            {/* SECONDARY LINKS */}
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 pt-2">
             <button
  onClick={() => {
    const section = document.getElementById("offers");
    section?.scrollIntoView({ behavior: "smooth" });
  }}
  className="text-sm sm:text-base text-gray-600 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400 transition-all duration-300 font-medium group flex items-center gap-1.5"
>
  <span className="relative">
    Special Deals
    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-green-600 group-hover:w-full transition-all duration-300"></span>
  </span>
  <svg
    className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
</button>

              
              <span className="text-gray-300 dark:text-gray-700">•</span>
              
              <Link
                to="/shop"
                className="text-sm sm:text-base text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 font-medium group flex items-center gap-1.5"
              >
                <span className="relative">
                  New Arrivals
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300"></span>
                </span>
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        )}

      </div>

      {/* ENHANCED ANIMATIONS */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
          }
          25% {
            transform: translateY(-20px) translateX(10px);
          }
          50% {
            transform: translateY(-10px) translateX(-10px);
          }
          75% {
            transform: translateY(-15px) translateX(5px);
          }
        }

        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes pulse-slow {
          0%, 100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 0.5;
            transform: scale(1.05);
          }
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.7s ease-out;
        }

        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out;
        }

        .animate-slideDown {
          animation: slideDown 0.8s ease-out;
        }

        .animate-slideUp {
          animation: slideUp 0.8s ease-out;
        }

        .animate-float {
          animation: float 20s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float 25s ease-in-out infinite;
          animation-delay: 2s;
        }

        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }

        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }

        .animation-delay-200 {
          animation-delay: 200ms;
        }

        .animation-delay-400 {
          animation-delay: 400ms;
        }

        .animation-delay-600 {
          animation-delay: 600ms;
        }
      `}</style>
    </section>
  );
}