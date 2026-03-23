import { FiEdit, FiTrash2 } from "react-icons/fi";
import { useEffect, useState } from "react";
import axios from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Products() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const token = localStorage.getItem("sellerToken");

      const res = await axios.get("/seller/products", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setProducts(res.data.products);
    } catch (err) {
      console.error("Failed to fetch seller products", err);
    }
  };

  // 🗑 DELETE PRODUCT
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    try {
      const token = localStorage.getItem("sellerToken");

      await axios.delete(`/products/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setProducts((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      alert("Failed to delete product");
    }
  };

  // ✅ TOGGLE ACTIVE / INACTIVE
  const handleToggleActive = async (id, current) => {
    try {
      const token = localStorage.getItem("sellerToken");
      await axios.put(
        `/products/${id}`,
        { isActive: !current },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setProducts((prev) =>
        prev.map((p) => (p._id === id ? { ...p, isActive: !current } : p))
      );
    } catch (err) {
      alert("Failed to update status");
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">My Products</h1>

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-700 text-gray-200">
            <tr>
              <th className="text-left p-4">Product</th>
              <th className="text-left p-4">Price</th>
              <th className="text-left p-4">Stock</th>
              <th className="text-left p-4">Status</th>
              <th className="text-right p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.length === 0 ? (
              <tr>
                <td colSpan="5" className="p-6 text-center text-gray-500">
                  No products found
                </td>
              </tr>
            ) : (
              products.map((product) => (
                <tr
                  key={product._id}
                  className="border-t hover:bg-gray-50"
                >
                  <td className="p-4 flex items-center gap-4">
                    <img
                      src={product.images?.[0]?.url}
                      alt={product.title}
                      className="w-16 h-16 rounded-lg object-cover border"
                    />
                    <span className="font-medium">
                      {product.title}
                    </span>
                  </td>

                  <td className="p-4 font-medium">
                    ₹{product.price}
                  </td>

                  <td className="p-4">{product.stock}</td>

                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      {product.stock === 0 ? (
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-700">
                          Out of Stock
                        </span>
                      ) : (
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            product.isActive
                              ? "bg-green-100 text-green-600"
                              : "bg-red-100 text-red-600"
                          }`}
                        >
                          {product.isActive ? "Active" : "Inactive"}
                        </span>
                      )}
                      <button
                        onClick={() => handleToggleActive(product._id, product.isActive)}
                        className={`px-2 py-1 rounded text-xs font-semibold border ${
                          product.isActive
                            ? "border-red-500 text-red-600 hover:bg-red-50"
                            : "border-green-500 text-green-600 hover:bg-green-50"
                        }`}
                        title={product.isActive ? "Deactivate product" : "Activate product"}
                      >
                        {product.isActive ? "Deactivate" : "Activate"}
                      </button>
                    </div>
                  </td>

                  <td className="p-4 text-right">
                    <button
                      onClick={() => navigate(`edit/${product._id}`)}
                      className="text-indigo-600 hover:text-indigo-800 mr-3"
                    >
                      <FiEdit />
                    </button>

                    <button
                      onClick={() => handleDelete(product._id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <FiTrash2 />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
