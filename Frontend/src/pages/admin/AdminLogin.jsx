import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { IconLock, IconMail, IconArrowRight, IconShieldCheck } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/context/ToastContext";

export default function AdminLogin() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const toast = useToast();

    const handleLogin = (e) => {
        e.preventDefault();
        setLoading(true);

        // Simulated network delay for premium feel
        setTimeout(() => {
            if (email === "admin@frecom.com" && password === "admin@123") {
                localStorage.setItem("adminAuthenticated", "true");
                toast.success("Welcome back, Admin!");
                navigate("/admin/dashboard");
            } else {
                toast.error("Invalid credentials. Please try again.");
            }
            setLoading(false);
        }, 1000);
    };

    return (
        <div className="min-h-screen bg-[#F8F9FA] flex items-center justify-center p-6 font-sans">
            <div className="max-w-md w-full">
                {/* Branding/Logo */}
                <div className="text-center mb-10">
                    <div className="w-16 h-16 bg-[#111827] rounded-2xl flex items-center justify-center text-blue-500 mx-auto mb-4 shadow-xl shadow-blue-500/10">
                        <IconShieldCheck size={36} stroke={1.5} />
                    </div>
                    <h1 className="text-3xl font-extrabold text-[#111827]">
                        FreCom<span className="text-blue-600">Admin</span>
                    </h1>
                    <p className="text-gray-500 mt-2 font-medium">Please sign in to access the control center.</p>
                </div>

                {/* Login Card */}
                <div className="bg-white rounded-3xl p-8 shadow-2xl shadow-gray-200/50 border border-gray-100">
                    <form onSubmit={handleLogin} className="space-y-6">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2 px-1">Email Address</label>
                            <div className="relative group">
                                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors">
                                    <IconMail size={20} />
                                </div>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-medium text-[#111827]"
                                    placeholder="admin@frecom.com"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2 px-1">Password</label>
                            <div className="relative group">
                                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors">
                                    <IconLock size={20} />
                                </div>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-medium text-[#111827]"
                                    placeholder="••••••••"
                                    required
                                />
                            </div>
                        </div>

                        <Button
                            type="submit"
                            disabled={loading}
                            className="w-full h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-base font-bold shadow-lg shadow-blue-600/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2 group"
                        >
                            {loading ? (
                                <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                                <>
                                    Connect to Dashboard
                                    <IconArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </Button>
                    </form>

                    <div className="mt-8 pt-8 border-t border-gray-50 text-center">
                        <p className="text-sm text-gray-400 font-medium">
                            Authorized personnel only. All activities are logged.
                        </p>
                    </div>
                </div>

                {/* Back to Site */}
                <button
                    onClick={() => navigate("/")}
                    className="mt-8 text-sm font-bold text-gray-500 hover:text-blue-600 transition-colors flex items-center justify-center gap-2 mx-auto"
                >
                    Return to FreCom Homepage
                </button>
            </div>
        </div>
    );
}
