import { useEffect, useState } from "react";
import { fetchAdminOrders } from "../../services/admin.service";
import Loader from "../../components/common/Loader";
import Pagination from "../../components/common/Pagination";
import { FiPackage, FiRefreshCw, FiAlertCircle } from "react-icons/fi";

const STATUS_STYLES = {
  delivered:  "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400",
  pending:    "bg-yellow-100 text-yellow-700 dark:bg-yellow-500/15 dark:text-yellow-400",
  processing: "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400",
  cancelled:  "bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-400",
  shipped:    "bg-indigo-100 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-400",
};

const statusStyle = (status = "") =>
  STATUS_STYLES[status.toLowerCase()] ||
  "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300";

export default function OrderList() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [refreshing, setRefreshing] = useState(false);

  const load = async (p = page, silent = false) => {
    if (!silent) setLoading(true);
    else setRefreshing(true);
    setError("");
    try {
      const data = await fetchAdminOrders({ page: p, limit: 10 });
      setItems(data.orders || []);
      setTotalPages(data.pagination?.totalPages || 1);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load orders");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => { load(page); }, [page]);

  return (
    <div className="space-y-5">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shadow-md shadow-indigo-500/30">
            <FiPackage size={15} className="text-white" />
          </div>
          <div>
            <h1 className="text-base font-bold text-gray-900 dark:text-white leading-none">
              Orders
            </h1>
            <p className="text-[11px] text-gray-400 dark:text-gray-500 mt-0.5">
              Manage and track all customer orders
            </p>
          </div>
        </div>
        <button
          onClick={() => load(page, true)}
          disabled={refreshing}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-700 dark:hover:text-gray-200 transition-all duration-200 disabled:opacity-50"
        >
          <FiRefreshCw size={12} className={refreshing ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* States */}
      {loading ? (
        <Loader />
      ) : error ? (
        <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 text-red-600 dark:text-red-400 text-sm">
          <FiAlertCircle size={16} className="shrink-0" />
          {error}
        </div>
      ) : (
        <>
          {/* Table */}
          <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm transition-colors duration-300">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 dark:border-gray-800">
                  {["Order ID", "Customer", "Items", "Images", "Total", "Status", "Created"].map((h) => (
                    <th
                      key={h}
                      className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {items.map((o) => (
                  <tr
                    key={o._id}
                    className="hover:bg-gray-50 dark:hover:bg-gray-800/60 transition-colors duration-150"
                  >
                    {/* Order ID */}
                    <td className="px-4 py-3">
                      <span className="font-mono text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">
                        #{o._id?.slice(-8).toUpperCase()}
                      </span>
                    </td>

                    {/* Customer */}
                    <td className="px-4 py-3">
                      <p className="font-medium text-gray-800 dark:text-gray-200 text-xs">
                        {o.user?.name}
                      </p>
                      <p className="text-[11px] text-gray-400 dark:text-gray-500 mt-0.5">
                        {o.user?.email}
                      </p>
                    </td>

                    {/* Items */}
                    <td className="px-4 py-3 max-w-[160px]">
                      <p className="text-xs text-gray-600 dark:text-gray-400 truncate">
                        {o.orderItems?.map((it) => it.name).join(", ")}
                      </p>
                      <p className="text-[11px] text-gray-400 dark:text-gray-500 mt-0.5">
                        {o.orderItems?.length} item{o.orderItems?.length !== 1 ? "s" : ""}
                      </p>
                    </td>

                    {/* Images */}
                    <td className="px-4 py-3">
                      <div className="flex -space-x-2">
                        {(o.orderItems || []).slice(0, 4).map((it, idx) => {
                          const src = it.image || it.product?.images?.[0]?.url || "";
                          return (
                            <img
                              key={idx}
                              src={src}
                              alt={it.name}
                              className="w-8 h-8 object-cover rounded-lg border-2 border-white dark:border-gray-900 shadow-sm"
                            />
                          );
                        })}
                        {o.orderItems?.length > 4 && (
                          <div className="w-8 h-8 rounded-lg border-2 border-white dark:border-gray-900 bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-[10px] font-semibold text-gray-500 dark:text-gray-400">
                            +{o.orderItems.length - 4}
                          </div>
                        )}
                      </div>
                    </td>

                    {/* Total */}
                    <td className="px-4 py-3">
                      <span className="text-sm font-semibold text-gray-800 dark:text-gray-100">
                        ₹{o.totalPrice?.toLocaleString()}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold capitalize ${statusStyle(o.orderStatus)}`}>
                        {o.orderStatus}
                      </span>
                    </td>

                    {/* Created */}
                    <td className="px-4 py-3">
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        {new Date(o.createdAt).toLocaleDateString()}
                      </p>
                      <p className="text-[11px] text-gray-400 dark:text-gray-500 mt-0.5">
                        {new Date(o.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                      </p>
                    </td>
                  </tr>
                ))}

                {items.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-4 py-12 text-center">
                      <FiPackage size={28} className="mx-auto text-gray-300 dark:text-gray-700 mb-2" />
                      <p className="text-sm text-gray-400 dark:text-gray-500">No orders found</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <Pagination page={page} totalPages={totalPages} onChange={setPage} />
        </>
      )}
    </div>
  );
}