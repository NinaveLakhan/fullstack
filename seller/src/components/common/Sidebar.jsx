import { NavLink } from "react-router-dom";
import {
  FiHome,
  FiBox,
  FiPlusSquare,
  FiShoppingCart,
  FiUser,
  FiLogOut,
} from "react-icons/fi";
import { useSellerAuth } from "../../context/SellerAuthContext";

export default function Sidebar() {
  const menu = [
    { name: "Dashboard", path: "/", icon: <FiHome /> },
    { name: "Products", path: "/products", icon: <FiBox /> },
    { name: "Add Product", path: "/add-product", icon: <FiPlusSquare /> },
    { name: "Orders", path: "/orders", icon: <FiShoppingCart /> },
    { name: "Profile", path: "/profile", icon: <FiUser /> },
  ];
  const { logout } = useSellerAuth();

  return (
    <aside className="w-64 h-screen bg-white shadow-lg fixed left-0 top-0">
      <div className="p-5 text-2xl font-bold border-b">
        ShopMe Seller
      </div>

      <nav className="mt-4">
        {menu.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-6 py-3 text-gray-700 hover:bg-indigo-50
               ${isActive ? "bg-indigo-100 text-indigo-600 font-semibold" : ""}`
            }
          >
            <span className="text-lg">{item.icon}</span>
            {item.name}
          </NavLink>
        ))}
      </nav>

      <div className="absolute bottom-5 w-full px-6">
        <button
          onClick={logout}
          className="flex items-center gap-3 text-red-500 hover:text-red-600">
          <FiLogOut />
          Logout
        </button>
      </div>
    </aside>
  );
}
