import { useEffect, useState } from "react";
import axios from "../api/axios";
import { FiEye } from "react-icons/fi";

const statusStyle = {
  pending: "bg-yellow-100 text-yellow-700",
  processing: "bg-blue-100 text-blue-700",
  shipped: "bg-purple-100 text-purple-700",
  delivered: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
};

const statusLabel = (status, cancelledBy) => {
  const s = (status || "").toLowerCase();
  if (s === "pending") return "Placed";
  if (s === "cancelled" && cancelledBy === "seller") return "Cancelled by Seller";
  if (s === "cancelled" && cancelledBy === "admin") return "Cancelled by Admin";
  if (s === "cancelled") return "Cancelled";
  return s.charAt(0).toUpperCase() + s.slice(1);
};

// ✅ image resolver
const getImageUrl = (image) => {
  if (!image) return "/placeholder.png"; // fallback
  if (image.startsWith("http")) return image;
  return `${import.meta.env.VITE_API_URL}/${image}`;
};

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const { data } = await axios.get("/seller/orders");
      setOrders(data.orders);
    } catch (err) {
      alert("Failed to fetch orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const cancelOrder = async (id) => {
    if (!confirm("Are you sure you want to cancel this order?")) return;
    const reason = prompt("Optional: provide a cancellation reason", "") || "";

    try {
      await axios.put(`/seller/orders/${id}/cancel`, { reason });
      alert("Order cancelled");
      fetchOrders();
    } catch (err) {
      alert(err.response?.data?.message || "Cancel failed");
    }
  };

  if (loading) return <p>Loading orders...</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Orders</h1>

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4">Order</th>
              <th className="p-4">Product</th>
              <th className="p-4">Customer</th>
              <th className="p-4">Amount</th>
              <th className="p-4">Status</th>
              <th className="p-4">Date</th>
              <th className="p-4 text-right">Action</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => {
              const item = order.orderItems?.[0];

              return (
                <tr key={order._id} className="border-t">
                  <td className="p-4 font-medium">
                    #{order._id.slice(-6)}
                  </td>

                  {/* ✅ Product Image */}
                  <td className="p-4 flex items-center gap-3">
                    <img
                      src={getImageUrl(item?.image)}
                      alt={item?.name}
                      className="w-12 h-12 object-cover rounded border"
                      onError={(e) => {
                        e.target.src = "/placeholder.png";
                      }}
                    />

                    <span className="line-clamp-1">
                      {item?.name}
                    </span>
                  </td>

                  <td className="p-4">{order.user?.name}</td>

                  <td className="p-4 font-semibold">
                    ₹{order.totalPrice}
                  </td>

                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        statusStyle[order.orderStatus]
                      }`}
                    >
                      {statusLabel(order.orderStatus, order.cancelledBy)}
                    </span>
                  </td>

                  <td className="p-4">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>

                  <td className="p-4 text-right space-x-2">
                    <button className="text-indigo-600">
                      <FiEye />
                    </button>

                    {(order.orderStatus === "processing" || order.orderStatus === "pending") && (
                      <button
                        onClick={() => cancelOrder(order._id)}
                        className="text-red-600 text-xs font-semibold"
                      >
                        Cancel
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {orders.length === 0 && (
          <p className="p-6 text-center text-gray-500">
            No orders found
          </p>
        )}
      </div>
    </div>
  );
}
