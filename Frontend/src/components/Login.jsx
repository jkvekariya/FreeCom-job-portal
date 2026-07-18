import { useState } from "react"
import { useNavigate, Link } from "react-router-dom";
import Snowfall from 'react-snowfall'
import picture from '../assets/loginfrecom.jpg';
import { Input } from "./ui/input";
import { useToast } from "@/context/ToastContext";
import { usePremium } from "@/context/PremiumContext";

export default function Login() {
  const { changeUserRole } = usePremium();
  const [form, setForm] = useState({
    role: "user",
    email: "",
    password: "",
  })
  const navigate = useNavigate();
  const toast = useToast();

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.email.trim()) {
      toast.error("Email is required");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      toast.error("Please enter a valid email format");
      return;
    }

    if (!form.password.trim()) {
      toast.error("Password is required");
      return;
    }

    try {
      const response = await fetch("http://localhost:4000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const data = await response.json();

      if (response.ok) {
        // Store token
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        changeUserRole(data.user.role);
        toast.success(`Welcome back, ${data.user.name}!`);
        // Smooth transition to homepage
        navigate("/");
      } else {
        toast.error(data.error || "Login failed. Please check your credentials.");
      }
    } catch (error) {
      console.error("Login Error:", error);
      toast.error("An error occurred during login. Please try again later.");
    }
  };

  return (
    <section className="min-h-screen flex flex-col md:flex-row bg-white relative">
      <Snowfall snowflakeCount={80} style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 50, pointerEvents: 'none' }} />

      {/* LEFT SECTION (50%) - Logo & Welcome Info */}
      <div className="w-full md:w-1/2 bg-[#f5f7f8] flex flex-col justify-center items-center p-12 text-center border-b md:border-b-0 md:border-r border-[#eaecf0]">
        <div className="mb-8">
          {/* You can replace this text with an img tag if you prefer the file 'loginfrecom.jpg' or similar */}
          <img
            src={picture}
            alt="FreCom Illustration"
            className="w-64 h-auto mx-auto mb-6 object-contain mix-blend-multiply"
          />
          <h1 className="text-4xl font-extrabold text-[#1A75E8] tracking-tight">FreCom</h1>
        </div>

        <h2 className="text-3xl font-bold text-[#0F1137] mb-4">
          Welcome Back!
        </h2>
        <p className="text-[#AEB4C1] text-lg max-w-md mx-auto">
          Enter your credentials to access your account and continue your journey with FreCom.
        </p>
      </div>

      {/* RIGHT SECTION (50%) - Login Form */}
      <div className="w-full md:w-1/2 bg-white flex flex-col justify-center items-center p-8 md:p-16">
        <div className="w-full max-w-md">

          <div className="mb-8 text-center md:text-left">
            <h3 className="text-2xl font-bold text-[#0F1137]">Sign In</h3>
            <p className="text-sm text-[#AEB4C1] mt-1">
              Please fill in your information below
            </p>
          </div>

          {/* ROLE SELECT */}
          <div className="flex gap-4 mb-6">
            <button
              type="button"
              onClick={() => setForm({ ...form, role: "user" })}
              className={`flex-1 py-3 rounded-xl border text-sm font-semibold transition-all duration-200
                ${form.role === "user"
                  ? "bg-[#1A75E8] text-white border-[#1A75E8] shadow-md transform -translate-y-0.5"
                  : "bg-white border-[#eaecf0] text-[#64748b] hover:bg-gray-50"
                }`}
            >
              User
            </button>

            <button
              type="button"
              onClick={() => setForm({ ...form, role: "company" })}
              className={`flex-1 py-3 rounded-xl border text-sm font-semibold transition-all duration-200
                ${form.role === "company"
                  ? "bg-[#1A75E8] text-white border-[#1A75E8] shadow-md transform -translate-y-0.5"
                  : "bg-white border-[#eaecf0] text-[#64748b] hover:bg-gray-50"
                }`}
            >
              Company
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* EMAIL */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-[#344054]">Email</label>
              <Input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full px-4 py-3 border border-[#d0d5dd] rounded-lg focus:ring-2 focus:ring-[#1A75E8] focus:border-[#1A75E8] outline-none transition-colors"
              // required removed to allow custom toast validation
              />
            </div>

            {/* PASSWORD */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-[#344054]">Password</label>
              <Input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full px-4 py-3 border border-[#d0d5dd] rounded-lg focus:ring-2 focus:ring-[#1A75E8] focus:border-[#1A75E8] outline-none transition-colors"
              // required removed to allow custom toast validation
              />
            </div>

            {/* FORGOT PASSWORD */}
            <div className="flex justify-end">
              <Link
                to="/forgot-password"
                className="text-sm font-medium text-[#1A75E8] hover:text-[#1557b0]"
              >
                Forgot password?
              </Link>
            </div>

            {/* SUBMIT */}
            <button
              type="submit"
              className="w-full py-3 bg-[#1A75E8] text-white font-semibold rounded-lg hover:bg-[#1557b0] transition-colors shadow-sm"
            >
              Sign In
            </button>
          </form>

          {/* REGISTER LINK */}
          <p className="text-sm text-center text-[#64748b] mt-8">
            Don’t have an account?{" "}
            <Link to="/register" className="text-[#1A75E8] font-semibold hover:text-[#1557b0]">
              Sign up
            </Link>
          </p>

        </div>
      </div>
    </section>
  )
}
