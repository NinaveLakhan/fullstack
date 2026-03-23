import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "../api/axios";
import { 
  Package, 
  Truck, 
  CheckCircle, 
  XCircle, 
  MapPin,
  Phone,
  User,
  ArrowLeft,
  Edit3,
  Save,
  ShoppingBag,
  Calendar,
  CreditCard
} from "lucide-react";

export default function OrderDetails() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [address, setAddress] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [cancelling, setCancelling] = useState(false);
  const [activeReviewProductId, setActiveReviewProductId] = useState(null);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const { data } = await axios.get(`/orders/${orderId}`);
        setOrder(data.order);
        setAddress(data.order.shippingAddress);
      } catch (error) {
        console.error("Failed to fetch order", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [orderId]);

  const labelForStatus = (status, cancelledBy) => {
    const s = (status || "").toLowerCase();
    if (s === "pending") return "Placed";
    if (s === "cancelled" && cancelledBy === "seller") return "Cancelled by Seller";
    if (s === "cancelled" && cancelledBy === "admin") return "Cancelled by Admin";
    if (s === "cancelled") return "Cancelled";
    return s.charAt(0).toUpperCase() + s.slice(1);
  };

  const getProgressPercentage = (status) => {
    const progress = {
      pending: 0,
      processing: 25,
      shipped: 65,
      delivered: 100,
      cancelled: 0,
    };
    return progress[status?.toLowerCase()] || 0;
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: "from-yellow-500 to-yellow-600",
      processing: "from-blue-500 to-blue-600",
      shipped: "from-purple-500 to-purple-600",
      delivered: "from-green-500 to-green-600",
      cancelled: "from-red-500 to-red-600",
    };
    return colors[status?.toLowerCase()] || "from-gray-500 to-gray-600";
  };

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });

  const handleUpdateAddress = async () => {
    try {
      setSaving(true);
      await axios.put(`/orders/${order._id}/address`, {
        shippingAddress: address,
      });
      alert("Address updated successfully!");
      setIsEditing(false);
    } catch (_) {
      alert("Update failed. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const canCancel = !!order && order.orderStatus === "processing" && !order.isPaid;
  const handleCancelOrder = async () => {
    if (!order) return;
    const confirmed = window.confirm(
      "Are you sure you want to cancel this order?"
    );
    if (!confirmed) return;
    try {
      setCancelling(true);
      const { data } = await axios.put(`/orders/${order._id}/cancel`);
      setOrder(data.order);
      alert("Order cancelled successfully.");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to cancel order");
    } finally {
      setCancelling(false);
    }
  };

  const canDelete = !!order && order.orderStatus === "cancelled";
  const handleDeleteOrder = async () => {
    if (!order) return;
    const confirmed = window.confirm("Delete this cancelled order from history?");
    if (!confirmed) return;
    try {
      await axios.delete(`/orders/${order._id}`);
      navigate("/my-orders");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete order");
    }
  };

  // ─── Truck sub-components ──────────────────────────────────────────────────

  function RoadDashes({ progress }) {
    const isMoving = progress > 0 && progress < 100;
    return (
      <svg
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
        preserveAspectRatio="none"
        aria-hidden
      >
        <line
          x1="0" y1="50%" x2="100%" y2="50%"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="2"
          strokeDasharray="12 12"
          className={isMoving ? "pb-road-dash" : ""}
        />
      </svg>
    );
  }

  function TruckIcon({ isCancelled }) {
    return (
      <div className="pb-truck-bob" style={{ position: "relative", willChange: "transform" }}>
        {/* Exhaust smoke */}
        {[0, 160, 320].map((delay, i) => (
          <div
            key={i}
            className="pb-exhaust"
            style={{
              position: "absolute",
              left: "-4px", top: "-8px",
              width: 6, height: 6,
              borderRadius: "50%",
              background: "rgba(180,180,180,0.55)",
              animationDelay: `${delay}ms`,
            }}
          />
        ))}

        {/* Truck body */}
        <div style={{ position: "relative", display: "inline-flex" }}>
          <Truck
            size={36}
            strokeWidth={2}
            style={{
              color: isCancelled ? "#ef4444" : "#a855f7",
              filter: isCancelled
                ? "drop-shadow(0 0 8px #ef444488)"
                : "drop-shadow(0 0 10px #a855f7aa)",
            }}
          />
          {/* Wheels */}
          {[{ left: "6px" }, { right: "4px" }].map((pos, i) => (
            <div
              key={i}
              className="pb-wheel-spin"
              style={{
                position: "absolute",
                ...pos,
                bottom: "-4px",
                width: 9, height: 9,
                borderRadius: "50%",
                background: "#1e1b4b",
                border: "2px solid #7c3aed",
                boxShadow: "0 0 4px #7c3aedaa",
              }}
            />
          ))}
        </div>

        {/* Dust puffs */}
        {[0, 200].map((delay, i) => (
          <div
            key={i}
            className="pb-dust-puff"
            style={{
              position: "absolute",
              right: "-14px", bottom: "2px",
              width: 14, height: 5,
              borderRadius: "50%",
              background: "rgba(167,139,250,0.35)",
              animationDelay: `${delay}ms`,
            }}
          />
        ))}
      </div>
    );
  }

  // ─── OrderProgressBar ──────────────────────────────────────────────────────

  const OrderProgressBar = ({ status, createdAt }) => {
    const progress = getProgressPercentage(status);
    const isCancelled = status?.toLowerCase() === "cancelled";

    const steps = [
      { icon: ShoppingBag, label: "Order Placed", value: 0 },
      { icon: Package, label: "Processing", value: 25 },
      { icon: Truck, label: "Shipped", value: 65 },
      { icon: MapPin, label: "Delivered", value: 100 },
    ];

    return (
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 sm:p-8 shadow-xl border border-gray-200 dark:border-gray-700 animate-slideUp animation-delay-200">
        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
          <div className="w-1 h-8 bg-gradient-to-b from-blue-600 to-purple-600 rounded-full"></div>
          Order Tracking
        </h3>

        {/* ── NEW Progress Bar ── */}
        <div style={{ marginBottom: 32 }}>

          {/* Label row */}
          <div style={{
            display: "flex", justifyContent: "space-between",
            alignItems: "baseline", marginBottom: 10,
          }}>
            <span style={{
              fontSize: 12, fontWeight: 700, letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: isCancelled ? "#f87171" : "#a78bfa",
              fontFamily: "monospace",
            }}>
              {isCancelled ? "⚠ Delivery Cancelled" : "In Transit"}
            </span>
            <span style={{
              fontSize: 18, fontWeight: 800,
              color: isCancelled ? "#f87171" : "#f5f3ff",
              fontFamily: "monospace",
            }}>
              {progress}%
            </span>
          </div>

          {/* Track */}
          <div style={{
            position: "relative",
            height: 18,
            borderRadius: 99,
            background: "rgba(30,27,75,0.9)",
            border: "1.5px solid rgba(139,92,246,0.25)",
            boxShadow: "inset 0 2px 6px rgba(0,0,0,0.4), 0 0 0 1px rgba(0,0,0,0.2)",
            overflow: "visible",
            marginBottom: 8,
          }}>

            {/* Clip container */}
            <div style={{
              position: "absolute", inset: 0,
              borderRadius: 99, overflow: "hidden",
            }}>
              {/* Fill bar */}
              <div
                className={isCancelled ? "pb-cancel-bar" : ""}
                style={{
                  position: "absolute", top: 0, left: 0, bottom: 0,
                  width: `${progress}%`,
                  borderRadius: 99,
                  background: isCancelled
                    ? "linear-gradient(90deg, #dc2626, #ef4444)"
                    : "linear-gradient(90deg, #6d28d9, #8b5cf6, #a855f7, #7c3aed)",
                  boxShadow: isCancelled
                    ? "0 0 12px #ef444466"
                    : "0 0 18px #7c3aed88",
                  transition: "width 0.9s cubic-bezier(0.4,0,0.2,1)",
                }}
              >
                {/* Shimmer */}
                {!isCancelled && (
                  <div
                    className="pb-shimmer"
                    style={{
                      position: "absolute", inset: 0,
                      background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.28), transparent)",
                      borderRadius: 99,
                    }}
                  />
                )}
              </div>

              {/* Road dashes */}
              <RoadDashes progress={progress} />
            </div>

            {/* Animated Truck — above overflow:hidden clip */}
            {!isCancelled && progress > 0 && progress < 100 && (
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  left: `${progress}%`,
                  transform: "translate(-50%, -50%)",
                  transition: "left 0.9s cubic-bezier(0.4,0,0.2,1)",
                  zIndex: 10,
                }}
              >
                <TruckIcon isCancelled={isCancelled} />
              </div>
            )}

            {/* Delivered Checkmark */}
            {progress === 100 && (
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  right: 0,
                  transform: "translate(50%, -50%)",
                  zIndex: 10,
                }}
                className="animate-bounce-in"
              >
                <CheckCircle
                  style={{ color: "#22c55e", filter: "drop-shadow(0 0 6px #22c55e88)" }}
                  size={32}
                  fill="currentColor"
                />
              </div>
            )}

            {/* Start marker */}
            <div style={{
              position: "absolute", left: 0, top: "50%",
              transform: "translate(-50%,-50%)",
              width: 10, height: 10, borderRadius: "50%",
              background: "#6d28d9",
              border: "2px solid #4c1d95",
              zIndex: 5,
            }} />

            {/* End marker */}
            <div style={{
              position: "absolute", right: 0, top: "50%",
              transform: "translate(50%,-50%)",
              width: 10, height: 10, borderRadius: "50%",
              background: progress === 100 ? "#22c55e" : "#374151",
              border: `2px solid ${progress === 100 ? "#16a34a" : "#1f2937"}`,
              boxShadow: progress === 100 ? "0 0 8px #22c55e88" : "none",
              zIndex: 5,
            }} />
          </div>

          {/* Origin / Destination sub-labels */}
          <div style={{
            display: "flex", justifyContent: "space-between",
            fontFamily: "monospace",
            fontSize: 11, color: "rgba(167,139,250,0.5)",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}>
            <span>Origin</span>
            <span>Destination</span>
          </div>
        </div>
        {/* ── END NEW Progress Bar ── */}

        {/* Progress Steps — unchanged */}
        <div className="grid grid-cols-4 gap-2 sm:gap-4">
          {steps.map((step, index) => {
            const StepIcon = step.icon;
            const isComplete = progress >= step.value;
            const isActive = progress === step.value && progress < 100;

            return (
              <div key={index} className="flex flex-col items-center">
                <div
                  className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center transition-all duration-500 ${
                    isCancelled && step.value > 0
                      ? "bg-gray-200 dark:bg-gray-700 text-gray-400"
                      : isComplete
                      ? "bg-gradient-to-br from-green-500 to-emerald-600 text-white shadow-lg shadow-green-500/50 scale-110"
                      : isActive
                      ? "bg-gradient-to-br from-purple-500 to-blue-600 text-white shadow-lg shadow-purple-500/50 animate-pulse scale-110"
                      : "bg-gray-200 dark:bg-gray-700 text-gray-400"
                  }`}
                >
                  <StepIcon size={20} strokeWidth={2.5} />
                </div>
                <span
                  className={`text-xs sm:text-sm mt-3 font-semibold text-center transition-colors ${
                    isComplete
                      ? "text-green-600 dark:text-green-400"
                      : "text-gray-500 dark:text-gray-400"
                  }`}
                >
                  {step.label}
                </span>
                {isComplete && (
                  <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {step.value === 0 && formatDate(createdAt)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 flex items-center justify-center">
        <div className="relative">
          <div className="h-20 w-20 animate-spin rounded-full border-4 border-gray-200 dark:border-gray-700 border-t-blue-600"></div>
          <div className="absolute inset-0 h-20 w-20 animate-ping rounded-full border-4 border-blue-600/20"></div>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 flex items-center justify-center">
        <div className="text-center">
          <Package className="w-24 h-24 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Order not found</h2>
          <button
            onClick={() => navigate("/my-orders")}
            className="mt-4 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors"
          >
            Back to Orders
          </button>
        </div>
      </div>
    );
  }

  const PLACEHOLDER = "https://via.placeholder.com/112x112.png?text=No+Image";
  const getApiBase = () =>
    (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-96 h-96 bg-blue-200/10 dark:bg-blue-500/5 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-purple-200/10 dark:bg-purple-500/5 rounded-full blur-3xl animate-float-delayed"></div>
      </div>

      <div className="relative max-w-5xl mx-auto px-4 py-6 sm:py-8 md:py-12">
        {/* Back Button */}
        <button
          onClick={() => navigate("/my-order")}
          className="group mb-6 sm:mb-8 flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-all duration-300 animate-slideDown"
        >
          <ArrowLeft className="group-hover:-translate-x-1 transition-transform" size={20} />
          <span className="font-medium">Back to Orders</span>
        </button>

        {/* Header */}
        <div className="mb-8 animate-slideDown">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
            <div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 dark:from-white dark:via-blue-300 dark:to-purple-300 bg-clip-text text-transparent mb-2">
                Order Details
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Order ID: <span className="font-mono font-bold">#{order._id.slice(-8)}</span>
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-white bg-gradient-to-r ${getStatusColor(
                  order.orderStatus
                )} shadow-lg`}
              >
                {labelForStatus(order.orderStatus, order.cancelledBy)}
              </span>
              <button
                onClick={handleCancelOrder}
                disabled={!canCancel || cancelling}
                className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                  canCancel && !cancelling
                    ? "bg-red-600 hover:bg-red-700 text-white"
                    : "bg-gray-200 dark:bg-gray-700 text-gray-500 cursor-not-allowed"
                }`}
                title={
                  canCancel
                    ? "Cancel this order"
                    : "Order cannot be cancelled now"
                }
              >
                {cancelling ? "Cancelling..." : "Cancel Order"}
              </button>
              <button
                onClick={handleDeleteOrder}
                disabled={!canDelete}
                className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                  canDelete
                    ? "bg-gray-900 hover:bg-black text-white"
                    : "bg-gray-200 dark:bg-gray-700 text-gray-500 cursor-not-allowed"
                }`}
                title={canDelete ? "Delete this cancelled order" : "Only cancelled orders can be deleted"}
              >
                Delete Order
              </button>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
            <div className="flex items-center gap-2">
              <Calendar size={16} />
              <span>Placed: {formatDate(order.createdAt)}</span>
            </div>
            <div className="flex items-center gap-2">
              <CreditCard size={16} />
              <span>Total: ₹{order.totalPrice?.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Order Progress */}
        <OrderProgressBar status={order.orderStatus} createdAt={order.createdAt} />

        {/* Order Items */}
        <div className="mt-8 bg-white dark:bg-gray-800 rounded-2xl p-6 sm:p-8 shadow-xl border border-gray-200 dark:border-gray-700 animate-slideUp animation-delay-400">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
            <div className="w-1 h-8 bg-gradient-to-b from-green-600 to-blue-600 rounded-full"></div>
            Order Items ({order.orderItems.length})
          </h2>

          <div className="space-y-4">
            {order.orderItems.map((item, index) => (
              <div
                key={item._id}
                className="flex gap-4 sm:gap-6 p-4 border border-gray-200 dark:border-gray-700 rounded-xl hover:border-blue-500 dark:hover:border-blue-500 hover:shadow-lg transition-all duration-300 group animate-fadeInUp"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Image */}
                <div className="relative overflow-hidden rounded-lg flex-shrink-0 shadow-md">
                  <img
                    src={resolveImage(item)}
                    alt={item.name}
                    className="w-24 h-24 sm:w-28 sm:h-28 object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-2"
                    onError={(e) => {
                      e.currentTarget.src = PLACEHOLDER;
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-2 line-clamp-2">
                    {item.name}
                  </h3>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="px-4 py-1.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-sm font-bold">
                      ₹{item.price?.toLocaleString()}
                    </span>
                    <span className="px-4 py-1.5 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full text-sm font-semibold">
                      Qty: {item.quantity}
                    </span>
                    <span className="px-4 py-1.5 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 rounded-full text-sm font-semibold">
                      Subtotal: ₹{(item.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                  {/* Write review (only if delivered) */}
                  {order.orderStatus === "delivered" && (
                    <div className="mt-3">
                      {activeReviewProductId === (item.product?._id || item.product) ? (
                        <div className="bg-gray-50 dark:bg-gray-900/40 border border-gray-200 dark:border-gray-700 rounded-lg p-3 space-y-2">
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-600 dark:text-gray-400">Your Rating:</span>
                            <div className="flex items-center gap-1">
                              {[1,2,3,4,5].map(n => (
                                <button
                                  key={n}
                                  onClick={() => setReviewRating(n)}
                                  className={`w-7 h-7 rounded flex items-center justify-center ${n <= reviewRating ? "text-yellow-500" : "text-gray-400"}`}
                                  title={`${n} star`}
                                >
                                  ★
                                </button>
                              ))}
                            </div>
                          </div>
                          <textarea
                            rows={3}
                            value={reviewComment}
                            onChange={(e) => setReviewComment(e.target.value)}
                            className="w-full px-3 py-2 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm"
                            placeholder="Share your experience…"
                          />
                          <div className="flex gap-2">
                            <button
                              onClick={async () => {
                                try {
                                  await axios.post(`/products/${item.product?._id || item.product}/reviews`, { rating: reviewRating, comment: reviewComment });
                                  alert("Review submitted");
                                  setActiveReviewProductId(null);
                                  setReviewComment("");
                                  setReviewRating(5);
                                } catch (err) {
                                  alert(err.response?.data?.message || "Failed to submit review");
                                }
                              }}
                              className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded text-sm"
                            >
                              Submit
                            </button>
                            <button
                              onClick={() => { setActiveReviewProductId(null); setReviewComment(""); }}
                              className="px-3 py-1.5 border rounded text-sm"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          onClick={() => setActiveReviewProductId(item.product?._id || item.product)}
                          className="mt-2 px-3 py-1.5 border rounded text-sm hover:bg-gray-50 dark:hover:bg-gray-900/40"
                        >
                          Write a Review
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Shipping Address */}
        <div className="mt-8 bg-white dark:bg-gray-800 rounded-2xl p-6 sm:p-8 shadow-xl border border-gray-200 dark:border-gray-700 animate-slideUp animation-delay-600">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
              <div className="w-1 h-8 bg-gradient-to-b from-purple-600 to-pink-600 rounded-full"></div>
              Shipping Address
            </h2>
            {order.orderStatus === "processing" && !isEditing && (
              <button
                onClick={() => setIsEditing(true)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 hover:bg-blue-200 dark:hover:bg-blue-900/50 rounded-lg font-semibold transition-colors"
              >
                <Edit3 size={16} />
                <span className="hidden sm:inline">Edit</span>
              </button>
            )}
          </div>

          <div className="space-y-4">
            {/* Full Name */}
            <div className="group">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                <User size={16} />
                Full Name
              </label>
              <input
                type="text"
                value={address?.fullName || ""}
                onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                disabled={!isEditing}
                className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 ${
                  isEditing
                    ? "border-blue-300 dark:border-blue-700 bg-white dark:bg-gray-700 focus:border-blue-500 dark:focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20"
                    : "border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 cursor-not-allowed"
                } text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500`}
                placeholder="Enter full name"
              />
            </div>

            {/* Phone */}
            <div className="group">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                <Phone size={16} />
                Phone Number
              </label>
              <input
                type="tel"
                value={address?.phone || ""}
                onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                disabled={!isEditing}
                className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 ${
                  isEditing
                    ? "border-blue-300 dark:border-blue-700 bg-white dark:bg-gray-700 focus:border-blue-500 dark:focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20"
                    : "border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 cursor-not-allowed"
                } text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500`}
                placeholder="Enter phone number"
              />
            </div>

            {/* Address */}
            <div className="group">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                <MapPin size={16} />
                Complete Address
              </label>
              <textarea
                value={address?.address || ""}
                onChange={(e) => setAddress({ ...address, address: e.target.value })}
                disabled={!isEditing}
                rows={4}
                className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 ${
                  isEditing
                    ? "border-blue-300 dark:border-blue-700 bg-white dark:bg-gray-700 focus:border-blue-500 dark:focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20"
                    : "border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 cursor-not-allowed"
                } text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 resize-none`}
                placeholder="Enter complete address"
              />
            </div>

            {/* Action Buttons */}
            {isEditing && (
              <div className="flex gap-3 pt-4 animate-fadeIn">
                <button
                  onClick={handleUpdateAddress}
                  disabled={saving}
                  className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 disabled:from-gray-400 disabled:to-gray-500 text-white px-6 py-3 rounded-xl font-bold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {saving ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Saving...</span>
                    </>
                  ) : (
                    <>
                      <Save size={20} />
                      <span>Save Changes</span>
                    </>
                  )}
                </button>
                <button
                  onClick={() => {
                    setIsEditing(false);
                    setAddress(order.shippingAddress);
                  }}
                  disabled={saving}
                  className="px-6 py-3 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-900 dark:text-white rounded-xl font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-30px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(40px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-20px); }
        }
        @keyframes bounce-in {
          0%   { opacity: 0; transform: translate(50%, -50%) scale(0); }
          50%  { transform: translate(50%, -50%) scale(1.2); }
          100% { opacity: 1; transform: translate(50%, -50%) scale(1); }
        }

        /* ── New progress bar keyframes (pb- prefix avoids conflicts) ── */
        @keyframes pb-shimmer {
          0%   { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
        @keyframes pb-truck-bob {
          0%, 100% { transform: translate(-50%, -50%) translateY(0px) rotate(-1deg); }
          50%       { transform: translate(-50%, -50%) translateY(-3px) rotate(1deg); }
        }
        @keyframes pb-wheel-spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes pb-dust-puff {
          0%   { opacity: 0.6; transform: scaleX(1) translateX(0); }
          100% { opacity: 0;   transform: scaleX(2.5) translateX(-8px); }
        }
        @keyframes pb-exhaust {
          0%   { opacity: 0.7; transform: translateY(0) scale(0.5); }
          100% { opacity: 0;   transform: translateY(-14px) scale(1.4); }
        }
        @keyframes pb-road-dash {
          from { stroke-dashoffset: 0; }
          to   { stroke-dashoffset: -24; }
        }
        @keyframes pb-cancel-pulse {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.6; }
        }

        .pb-shimmer     { animation: pb-shimmer     2.2s infinite linear; }
        .pb-truck-bob   { animation: pb-truck-bob   0.55s ease-in-out infinite; }
        .pb-wheel-spin  { animation: pb-wheel-spin  0.5s linear infinite; }
        .pb-dust-puff   { animation: pb-dust-puff   0.6s ease-out infinite; }
        .pb-exhaust     { animation: pb-exhaust      0.8s ease-out infinite; }
        .pb-road-dash   { animation: pb-road-dash   0.4s linear infinite; }
        .pb-cancel-bar  { animation: pb-cancel-pulse 1.2s ease-in-out infinite; }

        /* ── Existing animations kept intact ── */
        .animate-fadeIn        { animation: fadeIn 0.3s ease-out; }
        .animate-fadeInUp      { animation: fadeInUp 0.6s ease-out; animation-fill-mode: both; }
        .animate-slideDown     { animation: slideDown 0.5s ease-out; }
        .animate-slideUp       { animation: slideUp 0.7s ease-out; animation-fill-mode: both; }
        .animate-float         { animation: float 20s ease-in-out infinite; }
        .animate-float-delayed { animation: float 25s ease-in-out infinite 2s; }
        .animate-bounce-in     { animation: bounce-in 0.6s ease-out; }

        .animation-delay-200 { animation-delay: 200ms; }
        .animation-delay-400 { animation-delay: 400ms; }
        .animation-delay-600 { animation-delay: 600ms; }
      `}</style>
    </div>
  );
}
