import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "../api/axios";

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    title: "",
    price: "",
    category: "",
    subCategory: "",
    stock: "",
    description: "",
    isActive: true,
    images: [],
  });
  const [categories, setCategories] = useState([]);
  const [subOptions, setSubOptions] = useState([]);
  const [newImages, setNewImages] = useState([null, null, null, null, null]);

  useEffect(() => {
    fetchProduct();
    (async () => {
      try {
        const { data } = await axios.get("/categories");
        const cats = data.categories || [];
        if (cats.length) {
          setCategories(cats);
        } else {
          setCategories([
            { _id: "c1", name: "Electronics", children: [
              { _id: "c1-1", name: "Mobiles" },
              { _id: "c1-2", name: "Laptops" },
              { _id: "c1-3", name: "Headphones" },
              { _id: "c1-4", name: "Cameras" },
              { _id: "c1-5", name: "Gaming" },
              { _id: "c1-6", name: "Accessories" },
              { _id: "c1-7", name: "Fridge" },
              { _id: "c1-8", name: "AC" },
            ]},
            { _id: "c2", name: "Fashion", children: [
              { _id: "c2-1", name: "Men" },
              { _id: "c2-2", name: "Women" },
              { _id: "c2-3", name: "Children" },
            ]},
            { _id: "c3", name: "Home & Kitchen", children: [
              { _id: "c3-1", name: "Appliances" },
              { _id: "c3-2", name: "Cookware" },
            ]},
            { _id: "c4", name: "Groceries", children: [
              { _id: "c4-1", name: "Snacks" },
              { _id: "c4-2", name: "Beverages" },
            ]},
          ]);
        }
      } catch {
        setCategories([
          { _id: "c1", name: "Electronics", children: [
            { _id: "c1-1", name: "Mobiles" },
            { _id: "c1-2", name: "Laptops" },
            { _id: "c1-3", name: "Headphones" },
            { _id: "c1-4", name: "Cameras" },
            { _id: "c1-5", name: "Gaming" },
            { _id: "c1-6", name: "Accessories" },
            { _id: "c1-7", name: "Fridge" },
            { _id: "c1-8", name: "AC" },
          ]},
          { _id: "c2", name: "Fashion", children: [
            { _id: "c2-1", name: "Men" },
            { _id: "c2-2", name: "Women" },
            { _id: "c2-3", name: "Children" },
          ]},
          { _id: "c3", name: "Home & Kitchen", children: [
            { _id: "c3-1", name: "Appliances" },
            { _id: "c3-2", name: "Cookware" },
          ]},
          { _id: "c4", name: "Groceries", children: [
            { _id: "c4-1", name: "Snacks" },
            { _id: "c4-2", name: "Beverages" },
          ]},
        ]);
      }
    })();
  }, []);

  const fetchProduct = async () => {
    try {
      const { data } = await axios.get(`/products/${id}`);
      setForm({
        title: data.product.title,
        price: data.product.price,
        category: data.product.category,
        subCategory: data.product.subCategory || "",
        stock: data.product.stock,
        description: data.product.description,
        isActive: data.product.isActive,
        images: data.product.images || [],
      });
      deriveSubOptions(data.product.category);
      setLoading(false);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (form.category) {
      deriveSubOptions(form.category);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categories]);

  const deriveSubOptions = (parentName) => {
    const parent = categories.find((c) => c.name === parentName);
    const children = parent?.children?.map((c) => c.name) || [];
    if (parentName === "Electronics") {
      const extras = ["Fridge", "AC"];
      for (const e of extras) if (!children.includes(e)) children.push(e);
    }
    setSubOptions(children);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("sellerToken");

      await axios.put(`/products/${id}`, form, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      navigate("/products");
    } catch (err) {
      alert("Failed to update product");
    }
  };

  const handleNewImageSelect = (index, file) => {
    const updated = [...newImages];
    updated[index] = file;
    setNewImages(updated);
  };

  const handleReplaceImages = async () => {
    const fd = new FormData();
    newImages.forEach((img) => {
      if (img) fd.append("images", img);
    });
    if (![...fd.keys()].length) {
      alert("Select at least one image to upload");
      return;
    }
    try {
      const token = localStorage.getItem("sellerToken");
      await axios.put(`/seller/products/${id}/images`, fd, {
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data" },
      });
      await fetchProduct();
      alert("Images updated");
      setNewImages([null, null, null, null, null]);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update images");
    }
  };

  if (loading) return <p>Loading product...</p>;

  return (
    <div className="max-w-4xl mx-auto">
      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-gray-900 rounded-2xl shadow p-8 space-y-6"
      >
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Edit Product
        </h1>

        {/* GRID */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* TITLE */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Product Title
            </label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-2"
            />
          </div>

          {/* PRICE */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Price (₹)
            </label>
            <input
              type="number"
              name="price"
              value={form.price}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-2"
            />
          </div>

          {/* CATEGORY */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Category
            </label>
            <select
              name="category"
              value={form.category}
              onChange={(e) => {
                handleChange(e);
                deriveSubOptions(e.target.value);
                setForm((prev) => ({ ...prev, subCategory: "" }));
              }}
              className="w-full border rounded-lg px-4 py-2"
            >
              <option value="">Select category</option>
              {categories.map((c) => (
                <option key={c._id} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>

          {/* SUBCATEGORY */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Subcategory
            </label>
            <select
              name="subCategory"
              value={form.subCategory}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-2"
              disabled={!form.category}
            >
              <option value="">Select subcategory</option>
              {subOptions.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          {/* STOCK */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Stock
            </label>
            <input
              type="number"
              name="stock"
              value={form.stock}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-2"
            />
          </div>
        </div>

        {/* DESCRIPTION */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Product Description
          </label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows="5"
            className="w-full border rounded-lg px-4 py-3 resize-none"
          />
        </div>

        {/* STATUS */}
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            name="isActive"
            checked={form.isActive}
            onChange={handleChange}
            className="w-4 h-4"
          />
          <span className="text-sm">Product Active</span>
        </div>

        {/* IMAGES PREVIEW */}
        {form.images.length > 0 && (
          <div>
            <label className="block text-sm font-medium mb-2">
              Product Images
            </label>
            <div className="flex gap-3">
              {form.images.map((img, i) => (
                <img
                  key={i}
                  src={img.url}
                  alt=""
                  className="w-20 h-20 object-cover rounded-lg border"
                />
              ))}
            </div>
          </div>
        )}

        {/* REPLACE IMAGES */}
        <div>
          <label className="block text-sm font-medium mb-2">
            Replace Images (max 5)
          </label>
          <div className="grid grid-cols-5 gap-2">
            {newImages.map((img, idx) => (
              <label key={idx} className="block border rounded-lg h-20 flex items-center justify-center bg-gray-50 cursor-pointer">
                <input
                  type="file"
                  hidden
                  accept="image/*"
                  onChange={(e) => handleNewImageSelect(idx, e.target.files[0])}
                />
                {img ? (
                  <img src={URL.createObjectURL(img)} alt="" className="w-full h-full object-cover rounded-lg" />
                ) : (
                  <span className="text-xs text-gray-400">Select</span>
                )}
              </label>
            ))}
          </div>
          <button
            type="button"
            onClick={handleReplaceImages}
            className="mt-3 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg"
          >
            Upload New Images
          </button>
        </div>

        {/* BUTTON */}
        <div className="pt-4">
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
          >
            Update Product
          </button>
        </div>
      </form>
    </div>
  );
}
