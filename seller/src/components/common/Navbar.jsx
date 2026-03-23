import { useSellerAuth } from "../../context/SellerAuthContext";

export default function Navbar() {
  const { seller, loading } = useSellerAuth();

  if (loading) return null;

  return (
    <header className="h-16 bg-white shadow flex items-center justify-between px-6">
      <h2 className="text-xl font-semibold">Seller Dashboard</h2>

      {seller ? (
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-sm font-medium">{seller.name}</p>
            <p className="text-xs text-gray-500">{seller.email}</p>
          </div>

          <div className="w-10 h-10 rounded-full bg-indigo-500 text-white flex items-center justify-center font-semibold">
            {seller.name?.charAt(0).toUpperCase()}
          </div>
        </div>
      ) : (
        <p className="text-sm text-gray-500">Not logged in</p>
      )}
    </header>
  );
}
