import { useEffect, useState } from "react";
import { fetchSellers, verifySeller } from "../../services/admin.service";
import Loader from "../../components/common/Loader";
import Pagination from "../../components/common/Pagination";
import useDebounce from "../../hooks/useDebounce";
import { FiTruck, FiSearch, FiAlertCircle, FiCheckCircle, FiXCircle } from "react-icons/fi";

const Avatar = ({ name }) => {
  const initials = name
    ? name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()
    : "?";
  const colors = [
    "from-indigo-400 to-purple-500",
    "from-pink-400 to-rose-500",
    "from-emerald-400 to-teal-500",
    "from-amber-400 to-orange-500",
    "from-blue-400 to-cyan-500",
  ];
  const color = colors[name?.charCodeAt(0) % colors.length] || colors[0];
  return (
    <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${color} flex items-center justify-center shrink-0 shadow-sm`}>
      <span className="text-[11px] font-bold text-white">{initials}</span>
    </div>
  );
};

export default function SellerList() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [actionLoading, setActionLoading] = useState(null);
  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    const run = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await fetchSellers({ page, search: debouncedSearch, limit: 10 });
        setItems(data.sellers || []);
        setTotalPages(data.pagination?.totalPages || 1);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load sellers");
      } finally {
        setLoading(false);
      }
    };
    run();
  }, [page, debouncedSearch]);

  const handleVerify = async (id, value) => {
    setActionLoading(id);
    await verifySeller(id, value);
    const data = await fetchSellers({ page, search: debouncedSearch, limit: 10 });
    setItems(data.sellers || []);
    setTotalPages(data.pagination?.totalPages || 1);
    setActionLoading(null);
  };

  return (
    <div className="space-y-5">

      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shadow-md shadow-indigo-500/30">
            <FiTruck size={15} className="text-white" />
          </div>
          <div>
            <h1 className="text-base font-bold text-gray-900 dark:text-white leading-none">
              Sellers
            </h1>
            <p className="text-[11px] text-gray-400 dark:text-gray-500 mt-0.5">
              Manage and verify seller accounts
            </p>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <FiSearch size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" />
          <input
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            placeholder="Search name, email or shop"
            className="w-64 pl-9 pr-4 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 dark:focus:border-indigo-500 transition-all duration-200"
          />
        </div>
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
          <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm transition-colors duration-300">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 dark:border-gray-800">
                  {["Name", "Email", "Shop", "Verified", "Status", "Actions"].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {items.map((s) => (
                  <tr key={s._id} className="hover:bg-gray-50 dark:hover:bg-gray-800/60 transition-colors duration-150">

                    {/* Name */}
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <Avatar name={s.name} />
                        <span className="font-medium text-gray-800 dark:text-gray-200 text-xs">
                          {s.name}
                        </span>
                      </div>
                    </td>

                    {/* Email */}
                    <td className="px-4 py-3 text-xs text-gray-500 dark:text-gray-400">
                      {s.email}
                    </td>

                    {/* Shop */}
                    <td className="px-4 py-3">
                      <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                        {s.shopName || <span className="text-gray-300 dark:text-gray-600">—</span>}
                      </span>
                    </td>

                    {/* Verified */}
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                        s.isVerified
                          ? "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400"
                          : "bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400"
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${s.isVerified ? "bg-blue-500" : "bg-gray-400"}`} />
                        {s.isVerified ? "Verified" : "Unverified"}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                        s.isActive
                          ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400"
                          : "bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400"
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${s.isActive ? "bg-emerald-500" : "bg-gray-400"}`} />
                        {s.isActive ? "Active" : "Disabled"}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-4 py-3">
                      {s.isVerified ? (
                        <button
                          disabled={actionLoading === s._id}
                          onClick={() => handleVerify(s._id, false)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-semibold rounded-lg border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:border-gray-300 dark:hover:border-gray-600 disabled:opacity-50 transition-all duration-200"
                        >
                          <FiXCircle size={12} />
                          Unverify
                        </button>
                      ) : (
                        <button
                          disabled={actionLoading === s._id}
                          onClick={() => handleVerify(s._id, true)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm shadow-emerald-500/30 disabled:opacity-50 transition-all duration-200"
                        >
                          <FiCheckCircle size={12} />
                          Verify
                        </button>
                      )}
                    </td>
                  </tr>
                ))}

                {items.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-4 py-12 text-center">
                      <FiTruck size={28} className="mx-auto text-gray-300 dark:text-gray-700 mb-2" />
                      <p className="text-sm text-gray-400 dark:text-gray-500">No sellers found</p>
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