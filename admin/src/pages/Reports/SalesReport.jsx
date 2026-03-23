import { useEffect, useState } from "react";
import { fetchSalesReport } from "../../services/admin.service";
import Loader from "../../components/common/Loader";
import {
  FiBarChart2,
  FiShoppingCart,
  FiCheckCircle,
  FiDollarSign,
  FiAlertCircle,
  FiTrendingUp,
} from "react-icons/fi";

const StatCard = ({ icon: Icon, label, value, color }) => {
  const colorMap = {
    indigo: {
      bg: "bg-indigo-50 dark:bg-indigo-500/10",
      icon: "bg-indigo-600 shadow-indigo-500/30",
      text: "text-indigo-600 dark:text-indigo-400",
    },
    emerald: {
      bg: "bg-emerald-50 dark:bg-emerald-500/10",
      icon: "bg-emerald-600 shadow-emerald-500/30",
      text: "text-emerald-600 dark:text-emerald-400",
    },
    violet: {
      bg: "bg-violet-50 dark:bg-violet-500/10",
      icon: "bg-violet-600 shadow-violet-500/30",
      text: "text-violet-600 dark:text-violet-400",
    },
  };
  const c = colorMap[color] || colorMap.indigo;

  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-5 shadow-sm transition-colors duration-300">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
            {label}
          </p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
            {value}
          </p>
        </div>
        <div className={`w-9 h-9 rounded-lg ${c.icon} shadow-md flex items-center justify-center shrink-0`}>
          <Icon size={16} className="text-white" />
        </div>
      </div>
    </div>
  );
};

export default function SalesReport() {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const run = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await fetchSalesReport();
        setReport(data.report);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load report");
      } finally {
        setLoading(false);
      }
    };
    run();
  }, []);

  if (loading) return <Loader />;
  if (error)
    return (
      <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 text-red-600 dark:text-red-400 text-sm">
        <FiAlertCircle size={16} className="shrink-0" />
        {error}
      </div>
    );
  if (!report) return null;

  const months = Object.keys(report.revenueByMonth).sort();
  const maxRevenue = Math.max(...months.map((m) => report.revenueByMonth[m]), 1);

  return (
    <div className="space-y-5">

      {/* Header */}
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shadow-md shadow-indigo-500/30">
          <FiBarChart2 size={15} className="text-white" />
        </div>
        <div>
          <h1 className="text-base font-bold text-gray-900 dark:text-white leading-none">
            Sales Report
          </h1>
          <p className="text-[11px] text-gray-400 dark:text-gray-500 mt-0.5">
            Overview of orders and revenue
          </p>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard icon={FiShoppingCart} label="Total Orders" value={report.totalOrders} color="indigo" />
        <StatCard icon={FiCheckCircle} label="Paid Orders" value={report.paidOrders} color="emerald" />
        <StatCard icon={FiDollarSign} label="Total Revenue" value={`₹${report.totalRevenue?.toLocaleString()}`} color="violet" />
      </div>

      {/* Revenue by Month */}
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden transition-colors duration-300">
        {/* Card Header */}
        <div className="flex items-center gap-2 px-5 py-4 border-b border-gray-100 dark:border-gray-800">
          <FiTrendingUp size={15} className="text-indigo-500" />
          <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">
            Revenue by Month
          </span>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 dark:border-gray-800">
                {["Month", "Revenue", "Share"].map((h) => (
                  <th key={h} className="px-5 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {months.map((m) => {
                const rev = report.revenueByMonth[m];
                const pct = Math.round((rev / maxRevenue) * 100);
                return (
                  <tr key={m} className="hover:bg-gray-50 dark:hover:bg-gray-800/60 transition-colors duration-150">
                    <td className="px-5 py-3 text-xs font-medium text-gray-700 dark:text-gray-300">
                      {m}
                    </td>
                    <td className="px-5 py-3 text-xs font-semibold text-gray-900 dark:text-white">
                      ₹{rev?.toLocaleString()}
                    </td>
                    <td className="px-5 py-3 w-48">
                      <div className="flex items-center gap-2.5">
                        <div className="flex-1 h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-indigo-500 rounded-full transition-all duration-500"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="text-[11px] text-gray-400 dark:text-gray-500 w-8 text-right">
                          {pct}%
                        </span>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {months.length === 0 && (
                <tr>
                  <td colSpan={3} className="px-5 py-12 text-center">
                    <FiBarChart2 size={28} className="mx-auto text-gray-300 dark:text-gray-700 mb-2" />
                    <p className="text-sm text-gray-400 dark:text-gray-500">No data available</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}