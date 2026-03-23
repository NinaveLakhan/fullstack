import { NavLink } from "react-router-dom";
import {
  FiHome,
  FiUsers,
  FiShoppingBag,
  FiGrid,
  FiFileText,
  FiTruck,
  FiZap,
} from "react-icons/fi";

const Item = ({ to, icon: Icon, label }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `group flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
        isActive
          ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/30"
          : "text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-100"
      }`
    }
  >
    {({ isActive }) => (
      <>
        <Icon
          size={16}
          className={`shrink-0 transition-transform duration-200 group-hover:scale-110 ${
            isActive
              ? "text-white"
              : "text-gray-400 dark:text-gray-500 group-hover:text-gray-700 dark:group-hover:text-gray-300"
          }`}
        />
        <span className="truncate">{label}</span>
      </>
    )}
  </NavLink>
);

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 flex flex-col transition-colors duration-300">

      {/* Logo */}
      <div className="flex items-center gap-2.5 px-5 py-5 border-b border-gray-100 dark:border-gray-800">
        <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shadow-md shadow-indigo-500/30 shrink-0">
          <FiShoppingBag size={15} className="text-white" />
        </div>
        <span className="text-base font-bold tracking-tight text-gray-900 dark:text-white">
          ShopMe <span className="text-indigo-500 font-light">Admin</span>
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
        <p className="px-4 pb-2 text-[10px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-600">
          Menu
        </p>
        <Item to="/" icon={FiHome} label="Dashboard" />
        <Item to="/products" icon={FiShoppingBag} label="Products" />
        <Item to="/users" icon={FiUsers} label="Users" />
        <Item to="/sellers" icon={FiTruck} label="Sellers" />
        <Item to="/orders" icon={FiGrid} label="Orders" />
        <Item to="/reports" icon={FiFileText} label="Reports" />
        <Item to="/offers" icon={FiZap} label="Offers" />
      </nav>

    </aside>
  );
}