import { Navigate } from "react-router-dom";
import { useSellerAuth } from "../context/SellerAuthContext";

export default function ProtectedSellerRoute({ children }) {
  const { seller, loading } = useSellerAuth();

  if (loading) return null;

  if (!seller) {
    return <Navigate to="/seller/login" />;
  }

  if (seller.role === "seller" && seller.isVerified === false) {
    return <Navigate to="/seller/not-verified" />;
  }

  return children;
}
