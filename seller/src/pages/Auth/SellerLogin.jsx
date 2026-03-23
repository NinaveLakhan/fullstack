import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSellerAuth } from "../../context/SellerAuthContext";
import axios from "../../api/axios";

export default function SellerAuth() {
  const { login } = useSellerAuth();
  const navigate = useNavigate();

  const [isRegister, setIsRegister] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [shopName, setShopName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const url = isRegister ? "/auth/register" : "/auth/login";

      const payload = isRegister
        ? { name, email, password, role: "seller", shopName }
        : { email, password };

      const res = await axios.post(url, payload);

      login(res.data.user, res.data.token);
      if (res.data.user.role === "seller" && res.data.user.isVerified === false) {
        navigate("/seller/not-verified");
      } else {
        navigate("/");
      }
    } catch (err) {
      alert(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">
          {isRegister ? "Seller Registration" : "Seller Login"}
        </h2>

        {isRegister && (
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">
              Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border rounded-lg px-4 py-2"
              required
            />
          </div>
        )}
        {isRegister && (
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">
              Shop Name
            </label>
            <input
              type="text"
              value={shopName}
              onChange={(e) => setShopName(e.target.value)}
              className="w-full border rounded-lg px-4 py-2"
              placeholder="Your store name"
            />
          </div>
        )}

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border rounded-lg px-4 py-2"
            required
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium mb-1">
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border rounded-lg px-4 py-2"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700"
        >
          {loading
            ? "Please wait..."
            : isRegister
            ? "Register as Seller"
            : "Login"}
        </button>

        <p className="text-sm text-center mt-4">
          {isRegister ? "Already have a seller account?" : "New seller?"}
          <button
            type="button"
            onClick={() => setIsRegister(!isRegister)}
            className="ml-1 text-indigo-600 font-medium hover:underline"
          >
            {isRegister ? "Login" : "Register"}
          </button>
        </p>
      </form>
    </div>
  );
}
