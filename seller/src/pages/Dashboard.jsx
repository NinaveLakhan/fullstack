import { useEffect, useState } from "react";
import axios from "../api/axios";
import StatsCard from "../components/dashboard/StatsCard";
import {
  FiBox,
  FiShoppingBag,
  FiClock,
  
} from "react-icons/fi";
import { FaRupeeSign } from "react-icons/fa";

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    pendingOrders: 0,
    totalEarnings: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const token = localStorage.getItem("sellerToken");

      const res = await axios.get("/seller/dashboard", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setStats(res.data.stats);
    } catch (error) {
      console.error("Dashboard error:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <p className="text-gray-500">Loading dashboard...</p>;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      {/* 🔢 Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Products"
          value={stats.totalProducts}
          icon={<FiBox className="text-white text-xl" />}
          color="bg-indigo-500"
        />

        <StatsCard
          title="Total Orders"
          value={stats.totalOrders}
          icon={<FiShoppingBag className="text-white text-xl" />}
          color="bg-green-500"
        />

        <StatsCard
          title="Pending Orders"
          value={stats.pendingOrders}
          icon={<FiClock className="text-white text-xl" />}
          color="bg-yellow-500"
        />

        <StatsCard
          title="Total Earnings"
          value={`₹${stats.totalEarnings}`}
          icon={<FaRupeeSign className="text-white text-xl" />}
          color="bg-emerald-500"
        />
      </div>

      {/* Welcome */}
      <div className="mt-8 bg-white rounded-xl shadow p-6">
        <h2 className="text-lg font-semibold mb-2">
          Welcome to ShopMe Seller Panel 🎉
        </h2>
        <p className="text-gray-600">
          All data shown here belongs only to your seller account.
        </p>
      </div>
    </div>
  );
}
