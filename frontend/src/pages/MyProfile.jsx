import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUser, FaChevronRight, FaBox, FaSignOutAlt, FaCamera, FaEdit, FaSave, FaEnvelope, FaPhone } from "react-icons/fa";
import axios from "../api/axios";
import InitialAvatar from "../components/InitialAvatar";

export default function ProfilePage() {
  const navigate = useNavigate();
  const fileRef = useRef();

  const [isEditing, setIsEditing] = useState(false);
  const [profileImage, setProfileImage] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    mobile: "",
  });

  /* 🔥 LOAD USER */
  useEffect(() => {
    async function loadProfile() {
      try {
        const res = await axios.get("/users/me");
        const user = res.data.user;

        const [firstName = "", lastName = ""] = (user.name || "").split(" ");

        setForm({
          firstName,
          lastName,
          email: user.email,
          mobile: user.mobile || "",
        });

        setPreviewImage(user.profileImage || null);
      } catch {
        navigate("/login", { replace: true });
      } finally {
        setLoading(false);
      }
    }

    loadProfile();
  }, [navigate]);

  /* 🔹 IMAGE CHANGE */
  function handleImageChange(e) {
    const file = e.target.files[0];
    if (!file) return;

    setProfileImage(file);
    setPreviewImage(URL.createObjectURL(file));
  }

  /* 🔹 INPUT HANDLER */
  function handleChange(e) {
    const { name, value } = e.target;

    if (name === "mobile" && (!/^\d*$/.test(value) || value.length > 10)) return;

    setForm((prev) => ({ ...prev, [name]: value }));
  }

  /* 🔹 SAVE PROFILE */
  async function toggleEdit() {
    if (isEditing) {
      setSaving(true);
      try {
        const formData = new FormData();

        formData.append(
          "name",
          `${form.firstName} ${form.lastName}`.trim()
        );
        formData.append("mobile", form.mobile);

        if (profileImage) {
          formData.append("profileImage", profileImage);
        }

        await axios.put("/users/profile", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } catch (error) {
        console.error("Profile update failed");
      } finally {
        setSaving(false);
      }
    }

    setIsEditing((prev) => !prev);
  }

  /* 🔹 LOGOUT */
  function handleLogout() {
    localStorage.removeItem("token");
    navigate("/", { replace: true });
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-yellow-400"></div>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-10 px-4 md:px-10 animate-fade-in">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="mb-8 animate-slide-down">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
            My Profile
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage your account settings and preferences
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* LEFT SIDEBAR */}
          <aside className="w-full lg:w-80 animate-slide-in-left">
            <div className="bg-white dark:bg-gray-800 shadow-xl rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700">
              {/* Profile Header with Gradient */}
              <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 h-32 relative">
                <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2">
                  <div className="relative group">
                    {previewImage ? (
                      <img
                        src={previewImage}
                        alt="profile"
                        className="w-32 h-32 rounded-full object-cover border-4 border-white dark:border-gray-800 shadow-2xl transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-32 h-32 rounded-full border-4 border-white dark:border-gray-800 shadow-2xl">
                        <InitialAvatar name={form.firstName} size={120} />
                      </div>
                    )}

                    {isEditing && (
                      <button
                        onClick={() => fileRef.current.click()}
                        className="absolute bottom-2 right-2 bg-yellow-500 hover:bg-yellow-600 text-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 active:scale-95"
                      >
                        <FaCamera size={16} />
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <input
                type="file"
                ref={fileRef}
                hidden
                accept="image/*"
                onChange={handleImageChange}
              />

              {/* Profile Info */}
              <div className="pt-20 pb-6 px-6 text-center border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-1">
                  {form.firstName} {form.lastName}
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center justify-center gap-2">
                  <FaEnvelope size={12} />
                  {form.email}
                </p>
                {form.mobile && (
                  <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center justify-center gap-2 mt-1">
                    <FaPhone size={12} />
                    {form.mobile}
                  </p>
                )}
              </div>

              {/* Navigation */}
              <nav className="p-4 space-y-2">
                <Link
                  to="/my-order"
                  className="flex items-center justify-between p-4 rounded-xl hover:bg-yellow-50 dark:hover:bg-gray-700 transition-all duration-300 hover:shadow-md group"
                >
                  <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                    <div className="w-10 h-10 rounded-lg bg-yellow-100 dark:bg-gray-700 flex items-center justify-center group-hover:bg-yellow-200 dark:group-hover:bg-gray-600 transition-colors">
                      <FaBox className="text-yellow-600 dark:text-yellow-400" />
                    </div>
                    <span className="font-medium">My Orders</span>
                  </div>
                  <FaChevronRight className="text-gray-400 group-hover:text-yellow-600 dark:group-hover:text-yellow-400 group-hover:translate-x-1 transition-all duration-300" />
                </Link>

                <button
                  onClick={handleLogout}
                  className="w-full mt-4 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white py-4 rounded-xl flex justify-center items-center gap-2 font-semibold transition-all duration-300 hover:shadow-lg hover:scale-105 active:scale-95"
                >
                  <FaSignOutAlt />
                  Logout
                </button>
              </nav>
            </div>
          </aside>

          {/* RIGHT CONTENT */}
          <main className="flex-1 animate-slide-in-right">
            <div className="bg-white dark:bg-gray-800 shadow-xl rounded-2xl p-6 md:p-8 border border-gray-200 dark:border-gray-700">
              {/* Section Header */}
              <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-200 dark:border-gray-700">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 dark:text-white flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-yellow-100 dark:bg-gray-700 flex items-center justify-center">
                      <FaUser className="text-yellow-600 dark:text-yellow-400" />
                    </div>
                    Personal Information
                  </h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 ml-13">
                    Update your profile details
                  </p>
                </div>
                <button
                  onClick={toggleEdit}
                  disabled={saving}
                  className={`
                    flex items-center gap-2 px-6 py-3 rounded-xl font-semibold
                    transition-all duration-300 hover:scale-105 active:scale-95
                    ${
                      isEditing
                        ? "bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white shadow-lg"
                        : "bg-yellow-100 dark:bg-gray-700 text-yellow-700 dark:text-yellow-400 hover:bg-yellow-200 dark:hover:bg-gray-600"
                    }
                    disabled:opacity-50 disabled:cursor-not-allowed
                  `}
                >
                  {saving ? (
                    <>
                      <svg
                        className="animate-spin h-5 w-5"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Saving...
                    </>
                  ) : isEditing ? (
                    <>
                      <FaSave /> Save Changes
                    </>
                  ) : (
                    <>
                      <FaEdit /> Edit Profile
                    </>
                  )}
                </button>
              </div>

              {/* Form Fields */}
              <div className="space-y-8">
                {/* Name Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in-up">
                  <div className="group">
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      First Name
                    </label>
                    <input
                      name="firstName"
                      value={form.firstName}
                      onChange={handleChange}
                      disabled={!isEditing}
                      placeholder="Enter first name"
                      className={`
                        w-full px-4 py-3 rounded-xl border-2 
                        bg-gray-50 dark:bg-gray-700
                        text-gray-800 dark:text-white
                        transition-all duration-300
                        ${
                          isEditing
                            ? "border-yellow-300 dark:border-yellow-600 focus:border-yellow-500 focus:ring-4 focus:ring-yellow-100 dark:focus:ring-yellow-900"
                            : "border-gray-200 dark:border-gray-600 cursor-not-allowed opacity-70"
                        }
                      `}
                    />
                  </div>
                  <div className="group">
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Last Name
                    </label>
                    <input
                      name="lastName"
                      value={form.lastName}
                      onChange={handleChange}
                      disabled={!isEditing}
                      placeholder="Enter last name"
                      className={`
                        w-full px-4 py-3 rounded-xl border-2 
                        bg-gray-50 dark:bg-gray-700
                        text-gray-800 dark:text-white
                        transition-all duration-300
                        ${
                          isEditing
                            ? "border-yellow-300 dark:border-yellow-600 focus:border-yellow-500 focus:ring-4 focus:ring-yellow-100 dark:focus:ring-yellow-900"
                            : "border-gray-200 dark:border-gray-600 cursor-not-allowed opacity-70"
                        }
                      `}
                    />
                  </div>
                </div>

                {/* Email Field */}
                <div className="animate-fade-in-up" style={{ animationDelay: "100ms" }}>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
                    <FaEnvelope size={14} />
                    Email Address
                  </label>
                  <div className="relative">
                    <input
                      disabled
                      value={form.email}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-600 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 cursor-not-allowed"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs bg-gray-200 dark:bg-gray-600 px-2 py-1 rounded-full text-gray-600 dark:text-gray-400">
                      Cannot be changed
                    </span>
                  </div>
                </div>

                {/* Mobile Field */}
                <div className="animate-fade-in-up" style={{ animationDelay: "200ms" }}>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
                    <FaPhone size={14} />
                    Mobile Number
                  </label>
                  <input
                    name="mobile"
                    value={form.mobile}
                    onChange={handleChange}
                    disabled={!isEditing}
                    placeholder="Enter 10-digit mobile number"
                    maxLength={10}
                    className={`
                      w-full px-4 py-3 rounded-xl border-2 
                      bg-gray-50 dark:bg-gray-700
                      text-gray-800 dark:text-white
                      transition-all duration-300
                      ${
                        isEditing
                          ? "border-yellow-300 dark:border-yellow-600 focus:border-yellow-500 focus:ring-4 focus:ring-yellow-100 dark:focus:ring-yellow-900"
                          : "border-gray-200 dark:border-gray-600 cursor-not-allowed opacity-70"
                      }
                    `}
                  />
                  {isEditing && form.mobile.length > 0 && form.mobile.length < 10 && (
                    <p className="text-red-500 text-sm mt-1 animate-shake">
                      Mobile number must be 10 digits
                    </p>
                  )}
                </div>
              </div>

              {/* Info Box */}
              {isEditing && (
                <div className="mt-8 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-xl animate-slide-down">
                  <div className="flex gap-3">
                    <div className="text-yellow-600 dark:text-yellow-400 mt-0.5">
                      <svg
                        className="w-5 h-5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-yellow-800 dark:text-yellow-300 mb-1">
                        Editing Mode Active
                      </h3>
                      <p className="text-sm text-yellow-700 dark:text-yellow-400">
                        Make your changes and click "Save Changes" to update your profile. Click "Edit Profile" again to cancel.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
      <style jsx>{`
        /* Add this to your existing animations */
@keyframes fade-in-up {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in-up {
  animation: fade-in-up 0.6s ease-out forwards;
  opacity: 0;
}
      `}</style>
    </div>
  );
}