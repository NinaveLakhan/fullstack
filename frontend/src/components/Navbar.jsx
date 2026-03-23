import React, { useState } from "react";
import logoLight from "../assets/logo.png";
import logoDark from "../assets/logo-dark.png";
import { Link, useNavigate, useLocation } from "react-router-dom";

import {
  FiSearch,
  FiShoppingCart,
  FiUser,
  FiMenu,
  FiX,
  FiHeart,
  FiSun,
  FiMoon,
} from "react-icons/fi";

import { useTheme } from "../Context/ThemeContext";
import { useCart } from "../Context/CartContext";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchText, setSearchText] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  const { theme, toggleTheme } = useTheme();
  const { cart } = useCart();

  // ✅ LOGIN CHECK
  const isLoggedIn = Boolean(localStorage.getItem("token"));

  // ✅ Total cart quantity
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  // 🔹 Logo → Home + scroll top
  const handleLogoClick = () => {
    navigate("/");
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 0);
  };

  // 🔹 Categories / Deals scroll
  const handleScrollNavigation = (sectionId) => {
    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: sectionId } });
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
    setMenuOpen(false);
  };

  // 🔐 ACCOUNT CLICK HANDLER
  const handleAccountClick = () => {
    if (!isLoggedIn) {
      navigate("/login");
    } else {
      navigate("/my-profile");
    }
  };

  return (
    <nav className="w-full bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* LEFT */}
          <div className="flex items-center gap-8 lg:gap-12">
            {/* LOGO */}
            <div
              onClick={handleLogoClick}
              className="cursor-pointer flex items-center group"
            >
              <img
                src={theme === "dark" ? logoDark : logoLight}
                alt="ShopMe"
                className="h-16 lg:h-20 w-auto transition-all duration-300 group-hover:scale-105"
              />
            </div>

            {/* DESKTOP MENU */}
            <div className="hidden lg:flex items-center gap-1">
              <button
                onClick={() => handleScrollNavigation("categories")}
                className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-green-600 dark:hover:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg transition-all duration-200"
              >
                Categories
              </button>
              <button
                onClick={() => handleScrollNavigation("offers")}
                className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-green-600 dark:hover:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg transition-all duration-200"
              >
                Deals
              </button>
              <button
                onClick={() => navigate("/my-order")}
                className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-green-600 dark:hover:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg transition-all duration-200"
              >
                Delivery
              </button>
            </div>
          </div>

          {/* SEARCH */}
          <div className="hidden md:flex flex-1 justify-center px-6 max-w-2xl">
            <div className="relative w-full">
              <input
                onFocus={() => {
                  setSearchFocused(true);
                  navigate("/search");
                }}
                onBlur={() => setSearchFocused(false)}
                type="text"
                value={searchText}
                onChange={(e) => {
                  const v = e.target.value;
                  setSearchText(v);
                  navigate(`/search?q=${encodeURIComponent(v)}`);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    navigate(`/search?q=${encodeURIComponent(searchText.trim())}`);
                  }
                }}
                placeholder="Search for products..."
                className={`w-full bg-gray-50 dark:bg-gray-800 dark:text-white rounded-full py-2.5 pl-11 pr-4 text-sm outline-none border-2 transition-all duration-200 ${
                  searchFocused
                    ? "border-green-500 dark:border-green-400 shadow-md"
                    : "border-transparent hover:border-gray-300 dark:hover:border-gray-700"
                }`}
              />
              <FiSearch
                className={`absolute left-4 top-3 transition-colors duration-200 ${
                  searchFocused
                    ? "text-green-600 dark:text-green-400"
                    : "text-gray-400 dark:text-gray-500"
                }`}
                size={18}
              />
            </div>
          </div>

          {/* RIGHT (DESKTOP) */}
          <div className="hidden md:flex items-center gap-2 lg:gap-3">
            {/* WISHLIST */}
            <Link
              to="/wishlist"
              className="p-2.5 rounded-full text-gray-700 dark:text-gray-200 hover:text-green-600 dark:hover:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/20 transition-all duration-200 group"
            >
              <FiHeart size={20} className="group-hover:scale-110 transition-transform" />
            </Link>

            {/* ACCOUNT */}
            <button
              onClick={handleAccountClick}
              className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-green-600 dark:hover:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/20 transition-all duration-200 group"
            >
              <FiUser size={18} className="group-hover:scale-110 transition-transform" />
              <span className="hidden lg:inline">
                {isLoggedIn ? "Account" : "Login"}
              </span>
            </button>

            {/* CART */}
            <Link
              to="/cart"
              className="relative flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-green-600 dark:hover:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/20 transition-all duration-200 group"
            >
              <div className="relative">
                <FiShoppingCart size={20} className="group-hover:scale-110 transition-transform" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-green-600 dark:bg-green-500 text-white text-xs font-semibold rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
                    {cartCount > 9 ? "9+" : cartCount}
                  </span>
                )}
              </div>
              <span className="hidden lg:inline">Cart</span>
            </Link>

            {/* THEME TOGGLE */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 group"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <FiSun
                  size={20}
                  className="text-yellow-400 group-hover:rotate-90 transition-transform duration-300"
                />
              ) : (
                <FiMoon
                  size={20}
                  className="text-gray-700 group-hover:-rotate-12 transition-transform duration-300"
                />
              )}
            </button>
          </div>

          {/* MOBILE ICONS */}
          <div className="md:hidden flex items-center gap-3 text-gray-700 dark:text-gray-200">
            <Link
              to="/wishlist"
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-all"
            >
              <FiHeart size={22} />
            </Link>

            <Link to="/cart" className="relative p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-all">
              <FiShoppingCart size={22} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-green-600 dark:bg-green-500 text-white text-xs font-semibold rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount > 9 ? "9+" : cartCount}
                </span>
              )}
            </Link>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-all"
              aria-label="Toggle menu"
            >
              {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`md:hidden bg-white dark:bg-gray-900 border-t dark:border-gray-800 overflow-hidden transition-all duration-300 ease-in-out ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 py-4 space-y-1">
          {/* MOBILE SEARCH */}
          <div className="mb-4">
            <div className="relative">
              <input
                onFocus={() => navigate("/search")}
                type="text"
                value={searchText}
                onChange={(e) => {
                  const v = e.target.value;
                  setSearchText(v);
                  navigate(`/search?q=${encodeURIComponent(v)}`);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    navigate(`/search?q=${encodeURIComponent(searchText.trim())}`);
                  }
                }}
                placeholder="Search products..."
                className="w-full bg-gray-50 dark:bg-gray-800 dark:text-white rounded-full py-2.5 pl-11 pr-4 text-sm outline-none border-2 border-transparent focus:border-green-500 dark:focus:border-green-400 transition-all"
              />
              <FiSearch className="absolute left-4 top-3 text-gray-400 dark:text-gray-500" size={18} />
            </div>
          </div>

          <button
            onClick={() => handleScrollNavigation("categories")}
            className="block w-full text-left px-4 py-3 rounded-lg text-gray-700 dark:text-gray-200 hover:bg-green-50 dark:hover:bg-green-900/20 hover:text-green-600 dark:hover:text-green-400 transition-all font-medium"
          >
            Categories
          </button>

          <button
            onClick={() => handleScrollNavigation("offers")}
            className="block w-full text-left px-4 py-3 rounded-lg text-gray-700 dark:text-gray-200 hover:bg-green-50 dark:hover:bg-green-900/20 hover:text-green-600 dark:hover:text-green-400 transition-all font-medium"
          >
            Deals
          </button>

          <button
            onClick={() => {
              navigate("/my-order");
              setMenuOpen(false);
            }}
            className="block w-full text-left px-4 py-3 rounded-lg text-gray-700 dark:text-gray-200 hover:bg-green-50 dark:hover:bg-green-900/20 hover:text-green-600 dark:hover:text-green-400 transition-all font-medium"
          >
            Delivery
          </button>

          {/* MOBILE ACCOUNT */}
          <button
            onClick={() => {
              handleAccountClick();
              setMenuOpen(false);
            }}
            className="flex items-center gap-2 w-full text-left px-4 py-3 rounded-lg text-gray-700 dark:text-gray-200 hover:bg-green-50 dark:hover:bg-green-900/20 hover:text-green-600 dark:hover:text-green-400 transition-all font-medium"
          >
            <FiUser size={18} />
            <span>{isLoggedIn ? "My Profile" : "Login"}</span>
          </button>

          {/* MOBILE THEME TOGGLE */}
          <button
            onClick={toggleTheme}
            className="flex items-center gap-2 w-full text-left px-4 py-3 rounded-lg text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all font-medium mt-2 border-t dark:border-gray-800 pt-4"
          >
            {theme === "dark" ? (
              <>
                <FiSun size={18} className="text-yellow-400" />
                <span>Light Mode</span>
              </>
            ) : (
              <>
                <FiMoon size={18} />
                <span>Dark Mode</span>
              </>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
