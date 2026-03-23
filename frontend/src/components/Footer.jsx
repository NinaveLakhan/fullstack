import React from "react";
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-100 dark:bg-gray-950 text-gray-800 dark:text-white py-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Brand Section */}
        <div>
          <h2 className="text-xl font-semibold">ShopMe</h2>
          <p className="text-sm mt-3 leading-6 text-gray-600 dark:text-gray-300">
            Your reliable source for premium electronics, the latest fashion releases, and complete grocery essentials.
          </p>

          <div className="flex space-x-4 mt-4 text-lg">
            <FaFacebook className="cursor-pointer hover:text-blue-600 dark:hover:text-gray-300" />
            <FaTwitter className="cursor-pointer hover:text-blue-500 dark:hover:text-gray-300" />
            <FaInstagram className="cursor-pointer hover:text-pink-500 dark:hover:text-gray-300" />
            <FaYoutube className="cursor-pointer hover:text-red-600 dark:hover:text-gray-300" />
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
            <li><a href="#" className="hover:underline">Shop All</a></li>
            <li><a href="#" className="hover:underline">Special Offers</a></li>
            <li><a href="#" className="hover:underline">About Us</a></li>
            <li><a href="#" className="hover:underline">Contact</a></li>
            <li><a href="#" className="hover:underline">Blog</a></li>
          </ul>
        </div>

        {/* Customer Service */}
        <div>
          <h3 className="font-semibold mb-4">Customer Service</h3>
          <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
            <li><a href="#" className="hover:underline">Help Center</a></li>
            <li><a href="#" className="hover:underline">Shipping Info</a></li>
            <li><a href="#" className="hover:underline">Returns</a></li>
            <li><a href="#" className="hover:underline">Warranty</a></li>
            <li><a href="#" className="hover:underline">Track Order</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="font-semibold mb-4">Stay Updated</h3>
          <p className="text-sm mb-4 text-gray-600 dark:text-gray-300">
            Subscribe to get special offers, free giveaways, and updates.
          </p>

          <input
            type="email"
            placeholder="Enter your email"
            className="w-full px-3 py-2 rounded-md bg-white dark:bg-gray-800
            text-gray-800 dark:text-white border border-gray-300 dark:border-gray-700
            focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          <button
            className="mt-3 w-full bg-black dark:bg-white text-white dark:text-black
            py-2 rounded-md hover:opacity-90 transition"
          >
            Subscribe
          </button>
        </div>
      </div>

      <hr className="border-gray-300 dark:border-gray-700 mt-10" />

      {/* Bottom Section */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-sm mt-6 text-gray-600 dark:text-gray-400">
        <p>© 2025 ShopMe. All rights reserved.</p>

        <div className="flex space-x-4 mt-3 md:mt-0">
          <a href="#" className="hover:underline">Privacy Policy</a>
          <a href="#" className="hover:underline">Terms of Service</a>
          <a href="#" className="hover:underline">Powered by Keval</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
