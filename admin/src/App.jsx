import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./routes/ProtectedRoute";
import AdminRoutes from "./routes/AdminRoutes";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import AdminLogin from "./pages/auth/AdminLogin";
import UserList from "./pages/Users/UserList";
import SellerList from "./pages/Sellers/SellerList";
import OrderList from "./pages/Orders/OrderList";
import SalesReport from "./pages/Reports/SalesReport";
import OfferManager from "./pages/Offers/OfferManager";


export default function App() {
  return (
    <Routes>
      <Route path="/admin/login" element={<AdminLogin />} />

      <Route
        element={
          <ProtectedRoute>
            <AdminRoutes />
          </ProtectedRoute>
        }
      >
        <Route path="/" element={<Dashboard />} />
        <Route path="/products" element={<Products />} />
        <Route path="/users" element={<UserList />} />
        <Route path="/sellers" element={<SellerList />} />
        <Route path="/orders" element={<OrderList />} />
        <Route path="/reports" element={<SalesReport />} />
        <Route path="/offers" element={<OfferManager />} />
      </Route>
    </Routes>
  );
}
