import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../api/axios";

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const PLACEHOLDER =
    "https://via.placeholder.com/112x112.png?text=No+Image";

  const getApiBase = () => {
    const base = import.meta.env.VITE_API_URL || "";
    return base.replace(/\/+$/, "");
  };

  const resolveImage = (item) => {
    const preferred = item?.product?.images?.[0]?.url || "";
    const fallback = item?.image || "";
    const raw = preferred || fallback;
    if (!raw) return PLACEHOLDER;
    if (raw.includes("[object Object]")) return PLACEHOLDER;
    if (raw.startsWith("http")) return raw;
    const base = getApiBase();
    return base ? `${base}/${raw.replace(/^\/+/, "")}` : raw;
  };

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get("/orders/my-orders");
        setOrders(res.data.orders);
      } catch (error) {
        console.error("Failed to fetch orders:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  const getArrivalDate = (createdAt) => {
    const d = new Date(createdAt);
    d.setDate(d.getDate() + 5);
    return formatDate(d);
  };

  const mapStatusLabel = (status, cancelledBy) => {
    const s = (status || "").toLowerCase();
    if (s === "pending") return "Placed";
    if (s === "cancelled" && cancelledBy === "seller") return "Cancelled by Seller";
    if (s === "cancelled" && cancelledBy === "admin") return "Cancelled by Admin";
    if (s === "cancelled") return "Cancelled";
    return s.charAt(0).toUpperCase() + s.slice(1);
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
      processing: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
      shipped: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
      delivered: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
      cancelled: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
    };
    return colors[status.toLowerCase()] || "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400";
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="animate-pulse rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-6 h-48"
            >
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/4 mb-4"></div>
              <div className="h-32 bg-gray-200 dark:bg-gray-700 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      {/* Header with animation */}
      <div className="mb-8 animate-fade-in">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
          My Orders
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2">
          {orders.length} {orders.length === 1 ? "order" : "orders"}
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-16 animate-fade-in">
          <div className="text-6xl mb-4">📦</div>
          <p className="text-xl text-gray-600 dark:text-gray-400">No orders yet</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order, index) => (
            <div
              key={order._id}
              onClick={() => navigate(`/order-details/${order._id}`)}
              className="
                group cursor-pointer rounded-2xl border border-gray-200
                bg-white dark:bg-gray-900 dark:border-gray-700
                p-6 shadow-sm hover:shadow-xl
                transition-all duration-300 ease-out
                hover:scale-[1.01] hover:-translate-y-1
                animate-slide-up
              "
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Order Header */}
              <div className="flex justify-between items-start mb-6 pb-4 border-b border-gray-100 dark:border-gray-800">
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">
                    Order ID
                  </p>
                  <p className="text-sm font-mono font-medium text-gray-700 dark:text-gray-300">
                    #{order._id.slice(-8)}
                  </p>
                </div>
                <span
                  className={`
                    px-4 py-1.5 rounded-full text-xs font-semibold
                    ${getStatusColor(order.orderStatus)}
                    transition-all duration-300
                    group-hover:scale-105
                  `}
                >
                  {mapStatusLabel(order.orderStatus, order.cancelledBy)}
                </span>
              </div>

              {/* Products */}
              <div className="space-y-4">

                {order.orderItems.map((item, itemIndex) => (
                  
                
                  <div
                  
                    key={item.product}
                    className="flex gap-4 items-center relative"
                    style={{ animationDelay: `${(index * 100) + (itemIndex * 50)}ms` }}
                  >
                    {/* Image with overlay effect */}
                    <div className="relative overflow-hidden rounded-xl flex-shrink-0 group/img">
                      <img
                        src={resolveImage(item)}
                        alt={item.name}
                        className="
                          w-24 h-28 object-cover
                          transition-transform duration-500
                          group-hover/img:scale-110
                        "
                        onError={(e) => {
                          e.currentTarget.src = PLACEHOLDER;
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity duration-300"></div>
                    </div>

                    {/* Product Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-base font-semibold text-gray-800 dark:text-white mb-1 truncate group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {item.name}
                      </h3>
                      <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
                        <span className="font-semibold text-gray-700 dark:text-gray-300">
                          ₹{item.price.toLocaleString()}
                        </span>
                        <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                        <span>Qty: {item.quantity}</span>
                      </div>
                    </div>

                    {/* Delivery Info - Desktop */}
                    <div className="hidden sm:flex items-center gap-2 text-right">
                      {order.orderStatus === "delivered" ? (
                        <div className="flex items-center gap-2 bg-green-50 dark:bg-green-900/20 px-4 py-2 rounded-lg">
                          <svg className="w-5 h-5 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <div>
                            <p className="text-xs text-green-600 dark:text-green-400 font-medium">
                              Delivered
                            </p>
                            <p className="text-xs text-green-700 dark:text-green-300 font-semibold">
                              {formatDate(order.deliveredAt)}
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 bg-blue-50 dark:bg-blue-900/20 px-4 py-2 rounded-lg">
                          <svg className="w-5 h-5 text-blue-600 dark:text-blue-400 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                          </svg>
                          <div>
                            <p className="text-xs text-blue-600 dark:text-blue-400 font-medium">
                              Arriving by
                            </p>
                            <p className="text-xs text-blue-700 dark:text-blue-300 font-semibold">
                              {getArrivalDate(order.createdAt)}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Delivery Info - Mobile */}
              <div className="sm:hidden mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                {order.orderStatus === "delivered" ? (
                  <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <p className="text-sm font-medium">
                      Delivered on {formatDate(order.deliveredAt)}
                    </p>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
                    <svg className="w-4 h-4 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                    <p className="text-sm font-medium">
                      Arriving by {getArrivalDate(order.createdAt)}
                    </p>
                  </div>
                )}
              </div>

              {/* Hover Arrow Indicator */}
              <div className="absolute right-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1">
                <svg className="w-6 h-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add these animation keyframes to your global CSS or Tailwind config */}
      <style >{`
        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }

        .animate-slide-up {
          animation: slide-up 0.6s ease-out both;
        }
      `}</style>
    </div>
  );
}
