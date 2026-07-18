import { useState } from "react";
import { Link } from "react-router-dom";
import Snowfall from "react-snowfall";
import picture from "../assets/loginfrecom.jpg";
import { Input } from "../components/ui/input";
import { useToast } from "@/context/ToastContext";

export default function ForgotPassword() {
    const toast = useToast();
    const [form, setForm] = useState({ role: "user", email: "" });
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await fetch("http://localhost:4000/api/auth/forgot-password", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });
            const data = await response.json();
            if (response.ok) {
                setSent(true);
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
                <h2 className="text-3xl font-bold text-[#0F1137] mb-4">Reset Your Password</h2>
                <p className="text-[#AEB4C1] text-lg max-w-md mx-auto">
                    No worries! Enter your registered email address and we'll send you a secure reset link.
                </p>
            </div>

            {/* RIGHT SECTION */}
            <div className="w-full md:w-1/2 bg-white flex flex-col justify-center items-center p-8 md:p-16">
                <div className="w-full max-w-md">

                    {sent ? (
                        /* SUCCESS STATE */
                        <div className="text-center">
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold text-[#0F1137] mb-3">Check Your Email</h3>
                            <p className="text-[#64748b] mb-2">
                                We've sent a password reset link to <strong>{form.email}</strong>.
                            </p>
                            <p className="text-[#AEB4C1] text-sm mb-8">
                                The link expires in 1 hour. If you don't see it, check your spam folder.
                            </p>
                            {/* <div className="bg-[#f5f7f8] border border-[#eaecf0] rounded-xl p-4 mb-8 text-left">
                                <p className="text-xs font-semibold text-[#64748b] uppercase tracking-wide mb-1">
                                    📧 Dev / Test Note
                                </p>
                                <p className="text-sm text-[#64748b]">
                                    This project uses Ethereal test email. Check the <strong>backend terminal</strong> for the preview URL to view the email.
                                </p>
                            </div> */}
                            <Link
                                to="/login"
                                className="text-sm font-medium text-[#1A75E8] hover:text-[#1557b0]"
                            >
                                ← Back to Sign In
                            </Link>
                        </div>
                    ) : (
                        /* FORM STATE */
                        <>
                            <div className="mb-8 text-center md:text-left">
                                <h3 className="text-2xl font-bold text-[#0F1137]">Forgot Password</h3>
                                <p className="text-sm text-[#AEB4C1] mt-1">
                                    We'll send a reset link to your registered email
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
                                    User Account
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
                                    Company Account
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-[#344054]">Email Address</label>
                                    <Input
                                        type="email"
                                        name="email"
                                        value={form.email}
                                        onChange={handleChange}
                                        placeholder="you@example.com"
                                        className="w-full px-4 py-3 border border-[#d0d5dd] rounded-lg focus:ring-2 focus:ring-[#1A75E8] focus:border-[#1A75E8] outline-none transition-colors"
                                        required
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full py-3 bg-[#1A75E8] text-white font-semibold rounded-lg hover:bg-[#1557b0] transition-colors shadow-sm disabled:opacity-60 disabled:cursor-not-allowed"
                                >
                                    {loading ? "Sending..." : "Send Reset Link"}
                                </button>
                            </form>

                            <p className="text-sm text-center text-[#64748b] mt-8">
                                Remember your password?{" "}
                                <Link to="/login" className="text-[#1A75E8] font-semibold hover:text-[#1557b0]">
                                    Sign In
                                </Link>
                            </p>
                        </>
                    )}
                </div>
            </div>
        </section>
    );
}
