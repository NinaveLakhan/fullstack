import { useTheme } from "../../context/ThemeContext";
import { useAdminAuth } from "../../context/AdminAuthContext";
import { FiSun, FiMoon, FiLogOut } from "react-icons/fi";

export default function AdminNavbar() {
  const { theme, toggleTheme } = useTheme();
  const { admin, logout } = useAdminAuth();

  const initials = admin?.name
    ? admin.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()
    : "?";

  return (
    <header className="sticky top-0 z-10 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
      <div className="flex items-center justify-between px-6 h-14">

        {/* Left: breadcrumb / page title */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-gray-800 dark:text-gray-500 uppercase tracking-widest">
            Admin
          </span>
         
         
        </div>

        {/* Right: actions */}
        <div className="flex items-center gap-2">

          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200"
          >
            {theme === "dark" ? (
              <FiSun size={15} className="text-yellow-400" />
            ) : (
              <FiMoon size={15} />
            )}
          </button>

          {/* Divider */}
          <div className="w-px h-5 bg-gray-200 dark:bg-gray-700 mx-1" />

          {/* User info */}
          <div className="flex items-center gap-2.5">
            <div className="w-12 h-7 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center shadow-sm shadow-indigo-500/30">
              <span className="text-[10px] font-bold text-white leading-none">
                Admin
              </span>
            </div>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-200 hidden sm:block">
              {admin ? admin.name : "Guest"}
            </span>
          </div>

          {/* Divider */}
          <div className="w-px h-5 bg-gray-200 dark:bg-gray-700 mx-1" />

          {/* Logout */}
          <button
            onClick={logout}
            aria-label="Logout"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all duration-200"
          >
            <FiLogOut size={15} />
          </button>
        </div>
      </div>
    </header>
  );
}