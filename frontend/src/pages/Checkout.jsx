import { useCart } from "../Context/CartContext";
import axios from "../api/axios";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Checkout() {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [loading, setLoading] = useState(false);
  const [pincodeLoading, setPincodeLoading] = useState(false);
  const [pincodeError, setPincodeError] = useState("");

  const [address, setAddress] = useState({
    fullName: "",
    address: "",
    city: "",
    state: "",
    postalCode: "",
    phone: "",
    country: "India",
  });

  // 🔢 Price calculations
  const itemsPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const taxPrice = Math.round(itemsPrice * 0.18);
  const shippingPrice = 0;
  const totalPrice = itemsPrice + taxPrice;

  // 🧾 Backend-required orderItems
  const orderItems = cart.map((item) => ({
    product: item.productId,
    name: item.title,
    price: item.price,
    quantity: item.quantity,
    image: item.image,
  }));

  // 📍 Auto-fill city and state based on pincode
  const handlePincodeChange = async (pincode) => {
    setAddress({ ...address, postalCode: pincode, city: "", state: "" });
    setPincodeError("");

    if (pincode.length === 6) {
      setPincodeLoading(true);
      try {
        const response = await fetch(
          `https://api.postalpincode.in/pincode/${pincode}`
        );
        const data = await response.json();

        if (data[0].Status === "Success" && data[0].PostOffice?.length > 0) {
          const postOffice = data[0].PostOffice[0];
          setAddress((prev) => ({
            ...prev,
            city: postOffice.District,
            state: postOffice.State,
            postalCode: pincode,
          }));
        } else {
          setPincodeError("Invalid pincode");
        }
      } catch (error) {
        setPincodeError("Failed to fetch location");
      } finally {
        setPincodeLoading(false);
      }
    }
  };

  // 🚀 PLACE ORDER
  const placeOrderHandler = async () => {
    try {
      if (cart.length === 0) {
        alert("Cart is empty");
        return;
      }

      // ✅ Required fields validation
      for (const key in address) {
        if (!address[key]) {
          alert("Please fill all address fields");
          return;
        }
      }

      setLoading(true);

      const payload = {
        orderItems,
        shippingAddress: address,
        paymentMethod,
        itemsPrice,
        taxPrice,
        totalPrice,
      };

      const { data } = await axios.post("/orders", payload);

      // ✅ CASH ON DELIVERY
      if (paymentMethod === "COD") {
        clearCart();
        navigate("/confirmation");
        return;
      }

      // ✅ ONLINE PAYMENT
      const paymentRes = await axios.post("/payment/create-order", {
        orderId: data.order._id,
      });

      const options = {
        key: paymentRes.data.key,
        amount: paymentRes.data.razorpayOrder.amount,
        currency: "INR",
        order_id: paymentRes.data.razorpayOrder.id,
        name: "ShopMe",
        handler: async (response) => {
          await axios.post("/payment/verify", response);
          clearCart();
          navigate("/confirmation");
        },
        theme: { color: "#000" },
      };

      new window.Razorpay(options).open();
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert(err.response?.data?.message || "Order failed");
    } finally {
      setLoading(false);
    }
  };

  // 🛑 EMPTY CART UI
  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4">
        <div className="animate-bounce mb-6">
          <svg
            className="w-24 h-24 text-gray-300 dark:text-gray-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
            />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-2">
          Your cart is empty
        </h2>
        <p className="text-gray-500 dark:text-gray-400 mb-6">
          Add items to proceed with checkout
        </p>
        <button
          onClick={() => navigate("/")}
          className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-8 py-3 rounded-xl transition-all duration-300 hover:scale-105"
        >
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-24 max-w-7xl animate-fade-in">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between animate-slide-down">
        <div>
          <h1 className="text-3xl font-bold dark:text-white mb-2">Checkout</h1>
          <p className="text-gray-500 dark:text-gray-400">
            Complete your order in a few simple steps
          </p>
        </div>
        <button
          onClick={() => navigate("/cart")}
          className="text-yellow-600 hover:text-yellow-700 font-medium transition-colors duration-200 flex items-center gap-2"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to Cart
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* LEFT */}
        <div className="lg:col-span-2 space-y-6">
          {/* CART ITEMS */}
          <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 animate-slide-in-left">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center text-black font-bold">
                1
              </div>
              <h2 className="text-xl font-semibold dark:text-white">
                Review Items
              </h2>
            </div>

            <div className="space-y-4">
              {cart.map((item, index) => (
                <div
                  key={item.productId}
                  className="flex gap-4 items-center p-4 rounded-xl bg-gray-50 dark:bg-gray-800 transition-all duration-300 hover:shadow-md animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-20 h-20 rounded-lg object-contain bg-white dark:bg-gray-700 p-2"
                  />

                  <div className="flex-1">
                    <p className="font-medium dark:text-white line-clamp-2 mb-1">
                      {item.title}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Quantity: {item.quantity}
                    </p>
                  </div>

                  <p className="font-bold text-lg dark:text-white">
                    ₹{(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ADDRESS */}
          <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 animate-slide-in-left" style={{ animationDelay: "200ms" }}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center text-black font-bold">
                2
              </div>
              <h2 className="text-xl font-semibold dark:text-white">
                Delivery Information
              </h2>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Full Name *
                  </label>
                  <input
                    required
                    className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3 bg-transparent dark:text-white focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-200"
                    placeholder="Enter your full name"
                    value={address.fullName}
                    onChange={(e) =>
                      setAddress({ ...address, fullName: e.target.value })
                    }
                  />
                </div>

                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Phone Number *
                  </label>
                  <input
                    required
                    type="tel"
                    maxLength={10}
                    className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3 bg-transparent dark:text-white focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-200"
                    placeholder="10-digit mobile number"
                    value={address.phone}
                    onChange={(e) =>
                      setAddress({ ...address, phone: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Pincode *
                </label>
                <div className="relative">
                  <input
                    required
                    type="text"
                    maxLength={6}
                    className={`w-full border ${
                      pincodeError
                        ? "border-red-500"
                        : "border-gray-300 dark:border-gray-600"
                    } rounded-lg px-4 py-3 bg-transparent dark:text-white focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-200`}
                    placeholder="Enter 6-digit pincode"
                    value={address.postalCode}
                    onChange={(e) => handlePincodeChange(e.target.value)}
                  />
                  {pincodeLoading && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      <svg
                        className="animate-spin h-5 w-5 text-yellow-500"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                    </div>
                  )}
                </div>
                {pincodeError && (
                  <p className="text-red-500 text-sm mt-1 animate-shake">
                    {pincodeError}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    City *
                  </label>
                  <input
                    required
                    className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3 bg-gray-50 dark:bg-gray-800 dark:text-white cursor-not-allowed"
                    placeholder="Auto-filled from pincode"
                    value={address.city}
                    readOnly
                  />
                </div>

                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    State *
                  </label>
                  <input
                    required
                    className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3 bg-gray-50 dark:bg-gray-800 dark:text-white cursor-not-allowed"
                    placeholder="Auto-filled from pincode"
                    value={address.state}
                    readOnly
                  />
                </div>
              </div>

              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Full Address *
                </label>
                <textarea
                  required
                  rows={3}
                  className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3 bg-transparent dark:text-white focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-200 resize-none"
                  placeholder="House No., Building Name, Street, Area"
                  value={address.address}
                  onChange={(e) =>
                    setAddress({ ...address, address: e.target.value })
                  }
                />
              </div>
            </div>
          </div>

          {/* PAYMENT */}
          <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 animate-slide-in-left" style={{ animationDelay: "400ms" }}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center text-black font-bold">
                3
              </div>
              <h2 className="text-xl font-semibold dark:text-white">
                Payment Method
              </h2>
            </div>

            <div className="space-y-3">
              <label
                className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                  paymentMethod === "COD"
                    ? "border-yellow-400 bg-yellow-50 dark:bg-yellow-900/20"
                    : "border-gray-200 dark:border-gray-700 hover:border-yellow-300"
                }`}
              >
                <input
                  type="radio"
                  checked={paymentMethod === "COD"}
                  onChange={() => setPaymentMethod("COD")}
                  className="w-5 h-5 text-yellow-400 focus:ring-yellow-400"
                />
                <div className="flex items-center gap-3 flex-1">
                  <div className="w-12 h-12 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                    💵
                  </div>
                  <div>
                    <p className="font-semibold dark:text-white">
                      Cash on Delivery
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Pay when you receive
                    </p>
                  </div>
                </div>
              </label>

              <label
                className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                  paymentMethod === "ONLINE"
                    ? "border-yellow-400 bg-yellow-50 dark:bg-yellow-900/20"
                    : "border-gray-200 dark:border-gray-700 hover:border-yellow-300"
                }`}
              >
                <input
                  type="radio"
                  checked={paymentMethod === "ONLINE"}
                  onChange={() => setPaymentMethod("ONLINE")}
                  className="w-5 h-5 text-yellow-400 focus:ring-yellow-400"
                />
                <div className="flex items-center gap-3 flex-1">
                  <div className="w-12 h-12 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                    💳
                  </div>
                  <div>
                    <p className="font-semibold dark:text-white">
                      Online Payment
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      UPI, Card, Net Banking
                    </p>
                  </div>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* RIGHT - Order Summary */}
        <div className="lg:sticky lg:top-24 h-fit animate-slide-in-right">
          <div className="bg-gradient-to-br from-yellow-400 to-yellow-500 p-6 rounded-2xl shadow-2xl text-black">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                />
              </svg>
              Order Summary
            </h2>

            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 mb-4">
              <div className="space-y-3 text-sm font-medium">
                <div className="flex justify-between items-center">
                  <span>Items ({cart.length})</span>
                  <span>₹{itemsPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Tax (18%)</span>
                  <span>₹{taxPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Shipping</span>
                  <span className="flex items-center gap-1">
                    {shippingPrice === 0 ? (
                      <>
                        <svg
                          className="w-4 h-4"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        FREE
                      </>
                    ) : (
                      `₹${shippingPrice}`
                    )}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-black/10 rounded-xl p-4 mb-6">
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold">Total Amount</span>
                <span className="text-2xl font-bold">
                  ₹{totalPrice.toFixed(2)}
                </span>
              </div>
            </div>

            <button
              disabled={loading}
              onClick={placeOrderHandler}
              className="w-full bg-black hover:bg-gray-900 text-white font-bold py-4 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center gap-2 shadow-xl"
            >
              {loading ? (
                <>
                  <svg
                    className="animate-spin h-5 w-5"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Processing...
                </>
              ) : (
                <>
                  Place Order
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                </>
              )}
            </button>

            <div className="mt-4 flex items-center justify-center gap-2 text-xs">
              <svg
                className="w-4 h-4"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                  clipRule="evenodd"
                />
              </svg>
              <span>Secure checkout - Your data is protected</span>
            </div>
          </div>
        </div>
      </div>
      <style jsx>{`
       /* Existing animations */
@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slide-in {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes slide-up {
  from {
    transform: translateY(100%);
  }
  to {
    transform: translateY(0);
  }
}

/* New animations for checkout */
@keyframes slide-down {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slide-in-left {
  from {
    opacity: 0;
    transform: translateX(-30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes slide-in-right {
  from {
    opacity: 0;
    transform: translateX(30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes shake {
  0%, 100% {
    transform: translateX(0);
  }
  25% {
    transform: translateX(-5px);
  }
  75% {
    transform: translateX(5px);
  }
}

.animate-fade-in {
  animation: fade-in 0.5s ease-out;
}

.animate-slide-in {
  animation: slide-in 0.5s ease-out forwards;
  opacity: 0;
}

.animate-slide-up {
  animation: slide-up 0.4s ease-out;
}

.animate-slide-down {
  animation: slide-down 0.5s ease-out;
}

.animate-slide-in-left {
  animation: slide-in-left 0.6s ease-out forwards;
  opacity: 0;
}

.animate-slide-in-right {
  animation: slide-in-right 0.6s ease-out forwards;
  opacity: 0;
}

.animate-shake {
  animation: shake 0.4s ease-in-out;
}
      `}</style>
    </div>
  );
}
