import { useState, useEffect } from "react";
import axios from "../api/axios";
import InitialAvatar from "../components/InitialAvatar";

export default function SellerProfile() {
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    shopName: "",
    address: "",
    image: null,       // new uploaded file
    imageUrl: "",      // existing image from backend
    isVerified: false,
  });

  /* 🔹 Load seller profile */
  useEffect(() => {
    async function loadProfile() {
      try {
        const res = await axios.get("/seller/profile");

        setProfile((prev) => ({
          ...prev,
          name: res.data.name || "",
          email: res.data.email || "",              // 🔒 login email
          phone: res.data.phone || "",
          shopName: res.data.shopName || "",
          address: res.data.address || "",
          imageUrl: res.data.profileImage || "",
          isVerified: !!res.data.isVerified,
        }));
      } catch (err) {
        console.error("Failed to load seller profile");
      }
    }

    loadProfile();
  }, []);

  /* 🔹 Handle input change */
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  /* 🔹 Edit / Save toggle */
  const handleEditToggle = async () => {
    // 👉 SAVE
    if (isEditing) {
      try {
        setLoading(true);

        const formData = new FormData();
        formData.append("name", profile.name);
        formData.append("shopName", profile.shopName);
        // email is not editable by design

        if (profile.image) {
          formData.append("profileImage", profile.image);
        }

        await axios.put("/seller/profile", formData);

        alert("Profile updated successfully");

        // refresh image preview
        if (profile.image) {
          setProfile((prev) => ({
            ...prev,
            imageUrl: URL.createObjectURL(profile.image),
            image: null,
          }));
        }
      } catch (err) {
        alert("Failed to update profile");
      } finally {
        setLoading(false);
      }
    }

    setIsEditing((prev) => !prev);
  };

  return (
    <div className="max-w-5xl mx-auto">
      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Seller Profile</h1>

        <button
          onClick={handleEditToggle}
          disabled={loading}
          className={`px-6 py-2 rounded-lg text-white font-medium transition
            ${isEditing ? "bg-green-600 hover:bg-green-700" : "bg-indigo-600 hover:bg-indigo-700"}
            ${loading && "opacity-60 cursor-not-allowed"}`}
        >
          {isEditing ? "Save" : "Edit"}
        </button>
      </div>

      <div className="relative rounded-2xl overflow-hidden mb-6">
        <div className="h-28 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600" />
        <div className="absolute inset-0 flex items-end justify-between p-6">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-full border-4 border-white overflow-hidden -mt-10 bg-white shadow">
              {profile.image ? (
                <img src={URL.createObjectURL(profile.image)} className="w-full h-full object-cover" />
              ) : profile.imageUrl ? (
                <img src={profile.imageUrl} className="w-full h-full object-cover" />
              ) : (
                <InitialAvatar name={profile.name} size={80} />
              )}
            </div>
            <div>
              <h2 className="text-xl font-bold text-white drop-shadow">{profile.name || "Seller"}</h2>
              <p className="text-white/90 text-sm">{profile.shopName || "Your shop"}</p>
            </div>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${profile.isVerified ? "bg-green-500 text-white" : "bg-yellow-500 text-white"}`}>
            {profile.isVerified ? "Verified Seller" : "Verification Pending"}
          </span>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow p-6">
        <form className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* PROFILE IMAGE */}
          <div className="flex flex-col items-center">
            <div className="w-32 h-32 rounded-full border overflow-hidden flex items-center justify-center">
              {profile.image ? (
                <img
                  src={URL.createObjectURL(profile.image)}
                  className="w-full h-full object-cover"
                />
              ) : profile.imageUrl ? (
                <img
                  src={profile.imageUrl}
                  className="w-full h-full object-cover"
                />
              ) : (
                <InitialAvatar name={profile.name} size={128} />
              )}
            </div>

            {isEditing && (
              <label className="mt-4 text-sm font-medium cursor-pointer text-indigo-600">
                Change Photo
                <input
                  type="file"
                  name="image"
                  accept="image/*"
                  onChange={handleChange}
                  className="hidden"
                />
              </label>
            )}
          </div>

          {/* PROFILE INFO */}
          <div className="md:col-span-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              <Input
                label="Full Name"
                name="name"
                value={profile.name}
                onChange={handleChange}
                disabled={!isEditing}
              />

              {/* 🔒 EMAIL (ALWAYS VISIBLE, NEVER EDITABLE) */}
              <Input
                label="Email"
                value={profile.email}
                disabled
                forceVisible
              />
              <p className="text-xs text-gray-500 -mt-3 sm:col-span-2">Email is linked to your login and cannot be changed.</p>

              <Input
                label="Phone"
                name="phone"
                value={profile.phone}
                onChange={handleChange}
                disabled={!isEditing}
              />

              <Input
                label="Shop Name"
                name="shopName"
                value={profile.shopName}
                onChange={handleChange}
                disabled={!isEditing}
              />

              <div className="sm:col-span-2">
                <label className="block text-sm font-medium mb-1">
                  Address
                </label>
                <textarea
                  name="address"
                  value={profile.address}
                  onChange={handleChange}
                  disabled={!isEditing}
                  rows="3"
                  className={`w-full border rounded-lg px-4 py-2 outline-none
                    ${!isEditing
                      ? "bg-gray-100 text-gray-700 cursor-not-allowed"
                      : "focus:ring-2 focus:ring-indigo-500"}`}
                />
              </div>

            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

/* 🔹 Reusable Input Component */
function Input({ label, disabled, forceVisible, ...props }) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1">{label}</label>
      <input
        {...props}
        disabled={disabled}
        className={`w-full border rounded-lg px-4 py-2 outline-none
          ${disabled
            ? forceVisible
              ? "bg-gray-100 text-gray-700 cursor-not-allowed"
              : "bg-gray-100 cursor-not-allowed"
            : "focus:ring-2 focus:ring-indigo-500"}`}
      />
    </div>
  );
}
