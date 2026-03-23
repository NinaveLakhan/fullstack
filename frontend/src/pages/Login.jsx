import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser, registerUser } from "../api/auth.api";

export default function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // 🎯 Mouse effect
  const handleMouseMove = (e) => {
    setPos({ x: e.clientX, y: e.clientY });
  };

  // 🎯 Input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 🔐 SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (isRegister && form.password !== form.confirmPassword) {
      return setError("Passwords do not match");
    }

    try {
      setLoading(true);

      let res;
      if (isRegister) {
        res = await registerUser({
          name: form.name,
          email: form.email,
          password: form.password,
        });
      } else {
        res = await loginUser({
          email: form.email,
          password: form.password,
        });
      }

      // ✅ SAVE TOKEN
      localStorage.setItem("token", res.data.token);

      // ✅ REDIRECT
      navigate("/");

    } catch (err) {
      setError(
        err.response?.data?.message || "Authentication failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className="relative flex items-center justify-center
      min-h-[calc(100vh-80px)]
      bg-gray-200 dark:bg-gray-950 transition-colors"
    >
      {/* 🎨 MOUSE BLOBS */}
      <div
        className="pointer-events-none absolute w-96 h-96 rounded-full
        bg-pink-500/30 blur-3xl"
        style={{
          transform: `translate(${pos.x - 200}px, ${pos.y - 200}px)`,
        }}
      />
      <div
        className="pointer-events-none absolute w-96 h-96 rounded-full
        bg-blue-500/30 blur-3xl"
        style={{
          transform: `translate(${pos.x - 400}px, ${pos.y - 400}px)`,
        }}
      />

      {/* 🧊 CARD */}
      <form
        onSubmit={handleSubmit}
        className="relative z-10 w-[380px] rounded-2xl p-8 shadow-2xl
        backdrop-blur-xl bg-white/70 dark:bg-white/10
        border border-gray-200 dark:border-white/20
        text-gray-900 dark:text-white transition"
        style={{
          transform: `perspective(800px)
            rotateY(${(pos.x - window.innerWidth / 2) / 40}deg)
            rotateX(${-(pos.y - window.innerHeight / 2) / 40}deg)`,
        }}
      >
        <h2 className="text-3xl font-bold text-center mb-6">
          {isRegister ? "Create Account" : "Login"}
        </h2>

        {/* ERROR */}
        {error && (
          <p className="text-red-500 text-sm mb-3 text-center">
            {error}
          </p>
        )}

        {/* NAME */}
        {isRegister && (
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            className="w-full mb-4 bg-transparent px-2 py-2
            border-b border-gray-400 dark:border-white/40
            focus:outline-none"
            required
          />
        )}

        {/* EMAIL */}
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="w-full mb-4 bg-transparent px-2 py-2
          border-b border-gray-400 dark:border-white/40
          focus:outline-none"
          required
        />

        {/* PASSWORD */}
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="w-full mb-4 bg-transparent px-2 py-2
          border-b border-gray-400 dark:border-white/40
          focus:outline-none"
          required
        />

        {/* CONFIRM PASSWORD */}
        {isRegister && (
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={form.confirmPassword}
            onChange={handleChange}
            className="w-full mb-4 bg-transparent px-2 py-2
            border-b border-gray-400 dark:border-white/40
            focus:outline-none"
            required
          />
        )}

        {/* BUTTON */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-2 rounded-full font-semibold
          bg-gradient-to-r from-pink-500 to-blue-500
          text-white hover:scale-105 transition-transform
          disabled:opacity-50"
        >
          {loading
            ? "Please wait..."
            : isRegister
            ? "Register"
            : "Login"}
        </button>

        {/* TOGGLE */}
        <p className="text-center text-sm mt-5">
          {isRegister
            ? "Already have an account?"
            : "Don’t have an account?"}
          <span
            onClick={() => setIsRegister(!isRegister)}
            className="ml-1 font-semibold cursor-pointer hover:underline"
          >
            {isRegister ? "Login" : "Register"}
          </span>
        </p>
      </form>
    </div>
  );
}
