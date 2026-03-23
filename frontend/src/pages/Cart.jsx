import { useCart } from "../Context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const { cart, increaseQty, decreaseQty, removeFromCart } = useCart();
  const navigate = useNavigate();

  if (!cart.length) {
    return (
      <div className="flex flex-col items-center justify-center py-24 px-4">
        <div className="animate-bounce mb-4">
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
          Your Cart is Empty
        </h2>
        <p className="text-gray-500 dark:text-gray-400 mb-6">
          Add some items to get started
        </p>
        <button
          onClick={() => navigate("/")}
          className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-8 py-3 rounded-xl transition-all duration-300 hover:scale-105"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  const subtotal = cart.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );

  return (
    <div className="container mx-auto pb-40 px-4">
      <div className="flex items-center justify-between mb-8 animate-fade-in">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-1">
            Shopping Cart
          </h1>
          <p className="text-gray-500 dark:text-gray-400">
            {cart.length} {cart.length === 1 ? "item" : "items"}
          </p>
        </div>
        <button
          onClick={() => navigate("/")}
          className="text-yellow-600 hover:text-yellow-700 font-medium transition-colors duration-200"
        >
          ← Continue Shopping
        </button>
      </div>

      <div className="space-y-4">
        {cart.map((item, index) => (
          <div
            key={item.productId}
            className="
              group
              flex flex-col sm:flex-row gap-6
              bg-white dark:bg-gray-900
              p-6 rounded-2xl 
              border border-gray-200 dark:border-gray-700
              hover:shadow-xl hover:border-yellow-400 dark:hover:border-yellow-500
              transition-all duration-300
              animate-slide-in
            "
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="relative">
              <img
                src={item.image}
                alt={item.title}
                className="w-32 h-32 object-contain mx-auto sm:mx-0 transition-transform duration-300 group-hover:scale-110"
              />
            </div>

            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2 line-clamp-2">
                {item.title}
              </h3>

              <p className="text-green-600 dark:text-green-500 font-bold text-xl mb-4">
                ₹{item.price.toFixed(2)}
              </p>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-3 bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
                  <button
                    onClick={() => decreaseQty(item.productId)}
                    className="
                      w-9 h-9 rounded-lg 
                      bg-white dark:bg-gray-700
                      hover:bg-yellow-400 dark:hover:bg-yellow-500
                      hover:text-black
                      transition-all duration-200
                      flex items-center justify-center
                      font-bold text-lg
                      active:scale-95
                    "
                  >
                    −
                  </button>

                  <span className="min-w-[40px] text-center font-bold text-lg text-gray-800 dark:text-white">
                    {item.quantity}
                  </span>

                  <button
                    onClick={() => increaseQty(item.productId)}
                    className="
                      w-9 h-9 rounded-lg 
                      bg-white dark:bg-gray-700
                      hover:bg-yellow-400 dark:hover:bg-yellow-500
                      hover:text-black
                      transition-all duration-200
                      flex items-center justify-center
                      font-bold text-lg
                      active:scale-95
                    "
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() => removeFromCart(item.productId)}
                  className="
                    text-red-500 hover:text-red-600 
                    text-sm font-medium
                    flex items-center gap-1
                    transition-all duration-200
                    hover:scale-105
                  "
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                  Remove
                </button>
              </div>
            </div>

            <div className="flex flex-col items-end justify-between">
              <div className="text-xl font-bold text-gray-800 dark:text-white">
                ₹{(item.price * item.quantity).toFixed(2)}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 shadow-2xl z-50 animate-slide-up">
        <div className="container mx-auto px-4 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-baseline gap-2">
              <span className="text-gray-600 dark:text-gray-400 text-sm font-medium">
                Subtotal:
              </span>
              <p className="text-3xl font-bold text-gray-800 dark:text-white">
                ₹{subtotal.toFixed(2)}
              </p>
            </div>

            <button
              onClick={() => navigate("/checkout")}
              className="
                bg-gradient-to-r from-yellow-400 to-yellow-500
                hover:from-yellow-500 hover:to-yellow-600
                text-black font-bold 
                px-12 py-4 
                rounded-xl
                transition-all duration-300
                hover:scale-105 hover:shadow-xl
                active:scale-95
                flex items-center gap-2
                w-full sm:w-auto justify-center
              "
            >
              Proceed to Checkout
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
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
      <style jsx>{`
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
      `}</style>
    </div>
    
  );
}