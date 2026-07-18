import { useState, useEffect } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import Snowfall from "react-snowfall";
import picture from "../assets/loginfrecom.jpg";
import { Input } from "../components/ui/input";
import { useToast } from "@/context/ToastContext";

export default function ResetPassword() {
    const toast = useToast();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const token = searchParams.get("token");
    const role = searchParams.get("role");

    const [form, setForm] = useState({ newPassword: "", confirmPassword: "" });
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [invalidLink, setInvalidLink] = useState(false);

    useEffect(() => {
        if (!token || !role) {
            setInvalidLink(true);
        }
    }, [token, role]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (form.newPassword !== form.confirmPassword) {
            toast.error("Passwords do not match.");
            return;
        }
        if (form.newPassword.length < 6) {
            toast.error("Password must be at least 6 characters.");
            return;
        }

        setLoading(true);
        try {
            const response = await fetch("http://localhost:4000/api/auth/reset-password", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ token, newPassword: form.newPassword }),
            });
            const data = await response.json();
            if (response.ok) {
                toast.success("Password reset successfully! Please log in.");
                navigate("/login");
            } else {
                toast.error(data.error || "Something went wrong. Please try again.");
            }
        } catch (err) {
            console.error(err);
            toast.error("Network error. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const getPasswordStrength = (password) => {
        if (!password) return null;
        if (password.length < 6) return { label: "Too short", color: "#ef4444", width: "25%" };
        if (password.length < 8) return { label: "Weak", color: "#f59e0b", width: "50%" };
        if (/[A-Z]/.test(password) && /[0-9]/.test(password) && password.length >= 8)
            return { label: "Strong", color: "#10b981", width: "100%" };
        return { label: "Moderate", color: "#3b82f6", width: "75%" };
    };

    const strength = getPasswordStrength(form.newPassword);

    return (
        <section className="min-h-screen flex flex-col md:flex-row bg-white relative">
            <Snowfall
                snowflakeCount={80}
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    zIndex: 50,
                    pointerEvents: "none",
                }}
            />

            {/* LEFT SECTION */}
            <div className="w-full md:w-1/2 bg-[#f5f7f8] flex flex-col justify-center items-center p-12 text-center border-b md:border-b-0 md:border-r border-[#eaecf0]">
                <div className="mb-8">
                    <img
                        src={picture}
                        alt="FreCom Illustration"
                        className="w-64 h-auto mx-auto mb-6 object-contain mix-blend-multiply"
                    />
                    <h1 className="text-4xl font-extrabold text-[#1A75E8] tracking-tight">FreCom</h1>
                </div>
                <h2 className="text-3xl font-bold text-[#0F1137] mb-4">Set a New Password</h2>
                <p className="text-[#AEB4C1] text-lg max-w-md mx-auto">
                    Choose a strong, unique password to keep your account secure.
                </p>
            </div>

            {/* RIGHT SECTION */}
            <div className="w-full md:w-1/2 bg-white flex flex-col justify-center items-center p-8 md:p-16">
                <div className="w-full max-w-md">

                    {invalidLink ? (
                        /* INVALID LINK STATE */
                        <div className="text-center">
                            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold text-[#0F1137] mb-3">Invalid Reset Link</h3>
                            <p className="text-[#64748b] mb-8">
                                This password reset link is invalid or missing required parameters.
                            </p>
                            <Link
                                to="/forgot-password"
                                className="py-3 px-6 bg-[#1A75E8] text-white font-semibold rounded-lg hover:bg-[#1557b0] transition-colors"
                            >
                                Request a New Link
                            </Link>
                        </div>
                    ) : (
                        /* FORM STATE */
                        <>
                            <div className="mb-8 text-center md:text-left">
                                <h3 className="text-2xl font-bold text-[#0F1137]">Create New Password</h3>
                                <p className="text-sm text-[#AEB4C1] mt-1">
                                    Enter your new password below
                                </p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-5">
                                {/* NEW PASSWORD */}
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-[#344054]">New Password</label>
                                    <div className="relative">
                                        <Input
                                            type={showPassword ? "text" : "password"}
                                            name="newPassword"
                                            value={form.newPassword}
                                            onChange={handleChange}
                                            placeholder="••••••••"
                                            className="w-full px-4 py-3 border border-[#d0d5dd] rounded-lg focus:ring-2 focus:ring-[#1A75E8] focus:border-[#1A75E8] outline-none transition-colors pr-12"
                                            required
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#AEB4C1] hover:text-[#64748b] transition-colors"
                                        >
                                            {showPassword ? (
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                                                </svg>
                                            ) : (
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                                </svg>
                                            )}
                                        </button>
                                    </div>

                                    {/* Password strength bar */}
                                    {strength && (
                                        <div className="mt-2">
                                            <div className="h-1.5 bg-[#eaecf0] rounded-full overflow-hidden">
                                                <div
                                                    className="h-full rounded-full transition-all duration-300"
                                                    style={{ width: strength.width, backgroundColor: strength.color }}
                                                />
                                            </div>
                                            <p className="text-xs mt-1" style={{ color: strength.color }}>
                                                {strength.label}
                                            </p>
                                        </div>
                                    )}
                                </div>

                                {/* CONFIRM PASSWORD */}
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-[#344054]">Confirm Password</label>
                                    <Input
                                        type={showPassword ? "text" : "password"}
                                        name="confirmPassword"
                                        value={form.confirmPassword}
                                        onChange={handleChange}
                                        placeholder="••••••••"
                                        className="w-full px-4 py-3 border border-[#d0d5dd] rounded-lg focus:ring-2 focus:ring-[#1A75E8] focus:border-[#1A75E8] outline-none transition-colors"
                                        required
                                    />
                                    {form.confirmPassword && form.newPassword !== form.confirmPassword && (
                                        <p className="text-xs text-red-500 mt-1">Passwords do not match</p>
                                    )}
                                    {form.confirmPassword && form.newPassword === form.confirmPassword && (
                                        <p className="text-xs text-green-500 mt-1">✓ Passwords match</p>
                                    )}
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full py-3 bg-[#1A75E8] text-white font-semibold rounded-lg hover:bg-[#1557b0] transition-colors shadow-sm disabled:opacity-60 disabled:cursor-not-allowed"
                                >
                                    {loading ? "Resetting..." : "Reset Password"}
                                </button>
                            </form>

                            <p className="text-sm text-center text-[#64748b] mt-8">
                                Link expired?{" "}
                                <Link to="/forgot-password" className="text-[#1A75E8] font-semibold hover:text-[#1557b0]">
                                    Request a new one
                                </Link>
                            </p>
                        </>
                    )}

                </div>
            </div>
        </section>
    );
}
