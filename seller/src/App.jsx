import { BrowserRouter, Routes, Route } from "react-router-dom";
import SellerRoutes from "./routes/SellerRoutes";
import ProtectedSellerRoute from "./routes/ProtectedSellerRoute";
import EditProduct from "./pages/EditProduct";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import AddProduct from "./pages/AddProduct";
import Orders from "./pages/Orders";
import Profile from "./pages/Profile";
import SellerLogin from "./pages/Auth/SellerLogin";
import NotVerified from "./pages/Auth/NotVerified";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/seller/login" element={<SellerLogin />} />
        <Route path="/seller/not-verified" element={<NotVerified />} />

        <Route
          element={
            <ProtectedSellerRoute>
              <SellerRoutes />
            </ProtectedSellerRoute>
          }
        >
          <Route path="/" element={<Dashboard />} />
          <Route path="/products" element={<Products />} />
          <Route path="/add-product" element={<AddProduct />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/products/edit/:id" element={<EditProduct />} />

        </Route>

      </Routes>
    </BrowserRouter>
  );
}
