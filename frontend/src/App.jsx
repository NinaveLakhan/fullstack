import React from "react";
import { Route, Routes } from "react-router-dom";
import { useTheme } from "./Context/ThemeContext";

import Home from "./pages/Home";
import About from "./pages/About";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Confirmation from "./pages/Confirmation";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import MyOrders from "./pages/MyOrders";
import MyProfile from "./pages/MyProfile";
import OrderDetails from "./pages/OrderDetails";
import Product from "./pages/Product";
import Products from "./pages/Products";
import Search from "./pages/Search";
import Tearm from "./pages/Tearm";
import Wishlist from "./pages/Wishlist";
import AddProduct from "./pages/AddProduct";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const App = () => {
  const { theme } = useTheme();

  return (
    <>
      {/* FIXED NAVBAR */}
      <Navbar />

      {/* MAIN CONTENT WRAPPER */}
      <main
        className={`min-h-screen pt-5 
        ${theme === "dark" ? "bg-gray-950 text-white" : "bg-gray-200 text-gray-900"}`}
      >
        <div className="container mx-auto px-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/confirmation" element={<Confirmation />} />
             <Route path="/add-product" element={<AddProduct />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />

            <Route path="/my-order" element={<MyOrders />} />
            <Route path="/my-profile" element={<MyProfile />} />
            <Route path="/wishlist" element={<Wishlist />} />

            <Route path="/order-details/:orderId" element={<OrderDetails />} />
            <Route path="/product/:id" element={<Product />} />

            <Route path="/shop" element={<Products />} />
            <Route path="/search" element={<Search />} />

            <Route path="/terms" element={<Tearm />} />
          </Routes>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default App;
