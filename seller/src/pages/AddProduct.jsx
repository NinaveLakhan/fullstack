import { useEffect, useState } from "react";
import axios from "../api/axios";

export default function AddProduct() {
  const [form, setForm] = useState({
    title: "",
    price: "",
    stock: "",
    category: "",
    subCategory: "",
    description: "",
    features: [],
    images: [null, null, null, null, null],
  });

  const [featureInput, setFeatureInput] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [categories, setCategories] = useState([]);
  const [subOptions, setSubOptions] = useState([]);

  useEffect(() => {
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

  const findSubCats = (parentName) => {
    const parent = categories.find((c) => c.name === parentName);
    const children = parent?.children?.map((c) => c.name) || [];
    // Extend Electronics with extra requested items
    if (parentName === "Electronics") {
      const extras = ["Fridge", "AC"];
      for (const e of extras) if (!children.includes(e)) children.push(e);
    }
    return children;
  };

  /* ================= FEATURES ================= */
  const addFeature = () => {
    if (!featureInput.trim()) return;
    setForm({ ...form, features: [...form.features, featureInput.trim()] });
    setFeatureInput("");
  };

  const removeFeature = (index) => {
    const updated = form.features.filter((_, i) => i !== index);
    setForm({ ...form, features: updated });
  };

  /* ================= IMAGES ================= */
  const handleImageSelect = (index, file) => {
    const updatedImages = [...form.images];
    updatedImages[index] = file;
    setForm({ ...form, images: updatedImages });
  };

  const removeImage = (index) => {
    const updatedImages = [...form.images];
    updatedImages[index] = null;
    setForm({ ...form, images: updatedImages });
  };

  const resetForm = () => {
    setForm({
      title: "",
      price: "",
      stock: "",
      category: "",
      subCategory: "",
      description: "",
      features: [],
      images: [null, null, null, null, null],
    });
    setFeatureInput("");
  };

  /* ================= SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("price", form.price);
    formData.append("stock", form.stock);
    formData.append("category", form.category);
    if (form.subCategory) formData.append("subCategory", form.subCategory);
    formData.append("description", form.description);

    form.features.forEach((feature) => formData.append("features[]", feature));
    form.images.forEach((img) => {
      if (img) formData.append("images", img);
    });

    try {
      await axios.post("/seller/products", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("✅ Product added successfully");
      resetForm();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "❌ Failed to add product");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 mb-6">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">
            Add New Product
          </h1>
          <p className="text-slate-600">
            Fill in the details below to list your product
          </p>
        </div>

        {/* Main Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
            <h2 className="text-xl font-semibold text-slate-900 mb-6 flex items-center gap-2">
              <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Basic Information
            </h2>

            <div className="space-y-5">
              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Product Title *
                </label>
                <input
                  type="text"
                  placeholder="Enter product name"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none"
                  required
                />
              </div>

              {/* Price & Stock */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Price (₹) *
                  </label>
                  <input
                    type="number"
                    placeholder="0.00"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Stock Quantity *
                  </label>
                  <input
                    type="number"
                    placeholder="0"
                    value={form.stock}
                    onChange={(e) => setForm({ ...form, stock: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none"
                    required
                  />
                </div>
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Category *
                </label>
                <select
                  value={form.category}
                  onChange={(e) => {
                    const value = e.target.value;
                    setForm({ ...form, category: value, subCategory: "" });
                    setSubOptions(findSubCats(value));
                  }}
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none bg-white"
                  required
                >
                  <option value="">Select category</option>
                  {categories.map((c) => (
                    <option key={c._id} value={c.name}>{c.name}</option>
                  ))}
                </select>
              </div>

              {/* SubCategory */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Subcategory
                </label>
                <select
                  value={form.subCategory}
                  onChange={(e) => setForm({ ...form, subCategory: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none bg-white"
                  disabled={!form.category}
                >
                  <option value="">Select subcategory</option>
                  {subOptions.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Description *
                </label>
                <textarea
                  placeholder="Describe your product in detail..."
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none resize-none"
                  rows="5"
                  required
                />
              </div>
            </div>
          </div>

          {/* Features Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
            <h2 className="text-xl font-semibold text-slate-900 mb-6 flex items-center gap-2">
              <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
              Product Features
            </h2>

            <div className="flex gap-3 mb-4">
              <input
                type="text"
                placeholder="Add a feature (e.g., Waterproof, 5000mAh battery)"
                value={featureInput}
                onChange={(e) => setFeatureInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addFeature())}
                className="flex-1 px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none"
              />
              <button
                type="button"
                onClick={addFeature}
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl transition-colors flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Add
              </button>
            </div>

            {form.features.length > 0 ? (
              <ul className="space-y-2">
                {form.features.map((f, i) => (
                  <li
                    key={i}
                    className="flex justify-between items-center bg-indigo-50 border border-indigo-100 px-4 py-3 rounded-xl group hover:bg-indigo-100 transition-colors"
                  >
                    <span className="text-slate-700 flex items-center gap-2">
                      <span className="w-2 h-2 bg-indigo-600 rounded-full"></span>
                      {f}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeFeature(i)}
                      className="text-red-500 hover:text-red-700 hover:bg-red-50 p-1 rounded-lg transition-colors"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-center py-8 text-slate-400 border-2 border-dashed border-slate-200 rounded-xl">
                No features added yet. Add product highlights above.
              </div>
            )}
          </div>

          {/* Images Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
            <h2 className="text-xl font-semibold text-slate-900 mb-6 flex items-center gap-2">
              <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Product Images
              <span className="text-sm font-normal text-slate-500">(Max 5)</span>
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {form.images.map((img, index) => (
                <div key={index} className="relative group">
                  <label className="block w-full aspect-square rounded-xl border-2 border-dashed border-slate-300 hover:border-indigo-400 cursor-pointer overflow-hidden bg-slate-50 hover:bg-indigo-50 transition-all">
                    {img ? (
                      <>
                        <img
                          src={URL.createObjectURL(img)}
                          alt={`preview ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            removeImage(index);
                          }}
                          className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </>
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 group-hover:text-indigo-500 transition-colors">
                        <svg className="w-8 h-8 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        <span className="text-xs">Add Image</span>
                      </div>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      onChange={(e) => handleImageSelect(index, e.target.files[0])}
                    />
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex gap-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-semibold py-4 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-lg shadow-indigo-200"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Adding Product...
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Add Product
                </>
              )}
            </button>
            <button
              type="button"
              onClick={resetForm}
              className="px-8 py-4 bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold rounded-xl transition-colors"
            >
              Reset
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
