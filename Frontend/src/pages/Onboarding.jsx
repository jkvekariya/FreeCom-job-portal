import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { IconBriefcase, IconBuildingSkyscraper, IconCheck, IconRocket, IconStar, IconUpload } from "@tabler/icons-react";
import { useToast } from "@/context/ToastContext";

export default function Onboarding() {
    const navigate = useNavigate();
    const location = useLocation();
    const toast = useToast();

    // Accept role from navigation state, default to 'user' if direct access
    const initialRole = location.state?.role || "user";
    const [role, setRole] = useState(initialRole);

    const [step, setStep] = useState(2);
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        // User Fields
        headline: "",
        experienceLevel: "",
        skills: "",

        // Company Fields
        industry: "",
        companySize: "",
        bio: "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFinish = async () => {
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            toast.success("Profile setup complete!");
            // Redirect based on role
            if (role === 'company') {
                navigate("/company/view");
            } else {
                navigate("/profile/view");
            }
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6 font-sans">
            <div className="bg-white rounded-2xl shadow-xl max-w-4xl w-full overflow-hidden flex flex-col md:flex-row min-h-[600px]">

                {/* LEFT SIDE - BRANDING */}
                <div className="w-full md:w-5/12 bg-gradient-to-br from-[#1A75E8] to-[#0F4C81] p-10 flex flex-col justify-between text-white relative overflow-hidden">
                    <div className="relative z-10">
                        <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm mb-6">
                            <IconRocket size={24} className="text-white" />
                        </div>
                        <h1 className="text-3xl font-bold mb-4">Welcome to FreCom!</h1>
                        <p className="text-blue-100 leading-relaxed">
                            We just need a few more details to personalize your experience and connect you with the right {role === 'user' ? 'opportunities' : 'talent'}.
                        </p>
                    </div>

                    <div className="relative z-10 mt-12 space-y-4">
                        <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step > 1 ? "bg-green-500 text-white" : "bg-blue-400/30 font-bold text-sm"}`}>
                                {step > 1 ? <IconCheck size={16} stroke={3} /> : "1"}
                            </div>
                            <span className={step >= 1 ? "font-medium" : "opacity-60"}>Account Created</span>
                        </div>
                        <div className="w-0.5 h-6 bg-blue-400/30 ml-4"></div>
                        <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 2 ? "bg-blue-400/30" : "bg-white/10"}`}>
                                <span className="font-bold text-sm">2</span>
                            </div>
                            <span className={step >= 2 ? "font-medium" : "opacity-60"}>Smart Details</span>
                        </div>
                    </div>

                    {/* Decorative Circles */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl"></div>
                </div>

                {/* RIGHT SIDE - FORM */}
                <div className="w-full md:w-7/12 p-10 flex flex-col justify-center">

                    <div className="max-w-md mx-auto w-full">

                        {role === 'user' ? (
                            <>
                                {/* USER ONBOARDING FORM */}
                                <div className="mb-8">
                                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Enhance Your Profile</h2>
                                    <p className="text-gray-500 text-sm">Help our AI match you with the best jobs.</p>
                                </div>

                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Professional Headline</label>
                                        <div className="relative">
                                            <IconBriefcase className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                            <input
                                                name="headline"
                                                value={formData.headline}
                                                onChange={handleChange}
                                                placeholder="e.g. Senior Full Stack Developer"
                                                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-50/50 outline-none transition-all"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">Experience Level</label>
                                            <select
                                                name="experienceLevel"
                                                value={formData.experienceLevel}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-50/50 outline-none bg-white"
                                            >
                                                <option value="">Select Level</option>
                                                <option value="intern">Intern</option>
                                                <option value="junior">Junior (0-2 yrs)</option>
                                                <option value="mid">Mid-Level (2-5 yrs)</option>
                                                <option value="senior">Senior (5+ yrs)</option>
                                                <option value="lead">Lead / Manager</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">Top Skills</label>
                                            <input
                                                name="skills"
                                                value={formData.skills}
                                                onChange={handleChange}
                                                placeholder="React, Node.js..."
                                                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-50/50 outline-none"
                                            />
                                        </div>
                                    </div>

                                    <div className="p-4 bg-blue-50 rounded-xl border border-blue-100 flex gap-3">
                                        <IconStar className="text-blue-600 shrink-0" size={20} />
                                        <p className="text-xs text-blue-700 leading-relaxed">
                                            <strong>Pro Tip:</strong> Adding specific skills helps our AI recommend your profile to recruiters 3x more often!
                                        </p>
                                    </div>
                                </div>
                            </>
                        ) : (
                            <>
                                {/* COMPANY ONBOARDING FORM */}
                                <div className="mb-8">
                                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Company Details</h2>
                                    <p className="text-gray-500 text-sm">Make your company stand out to candidates.</p>
                                </div>

                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Company Industry</label>
                                        <div className="relative">
                                            <IconBuildingSkyscraper className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                            <select
                                                name="industry"
                                                value={formData.industry}
                                                onChange={handleChange}
                                                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-50/50 outline-none bg-white appearance-none"
                                            >
                                                <option value="">Select Industry</option>
                                                <option value="tech">Technology & SaaS</option>
                                                <option value="finance">Finance & Fintech</option>
                                                <option value="health">Healthcare</option>
                                                <option value="education">Education</option>
                                                <option value="retail">E-commerce & Retail</option>
                                                <option value="other">Other</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">Company Size</label>
                                            <select
                                                name="companySize"
                                                value={formData.companySize}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-50/50 outline-none bg-white"
                                            >
                                                <option value="">Select Size</option>
                                                <option value="1-10">1-10 Employees</option>
                                                <option value="11-50">11-50 Employees</option>
                                                <option value="51-200">51-200 Employees</option>
                                                <option value="200+">200+ Employees</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">Logo Upload</label>
                                            <div className="w-full h-[46px] border border-gray-200 rounded-xl flex items-center justify-center text-gray-400 text-sm cursor-pointer hover:bg-gray-50 hover:border-blue-300 transition border-dashed">
                                                <IconUpload size={16} className="mr-2" /> Upload Logo
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Short Bio / Tagline</label>
                                        <textarea
                                            name="bio"
                                            value={formData.bio}
                                            onChange={handleChange}
                                            placeholder="e.g. We are building the future of remote work..."
                                            rows={3}
                                            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-50/50 outline-none resize-none"
                                        />
                                    </div>
                                </div>
                            </>
                        )}

                        <div className="mt-10">
                            <button
                                onClick={handleFinish}
                                disabled={loading}
                                className="w-full bg-[#1A75E8] hover:bg-[#1564C0] text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-blue-500/30 transition-all transform hover:-translate-y-0.5 disabled:opacity-70 flex items-center justify-center gap-2"
                            >
                                {loading ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                        Setting up...
                                    </>
                                ) : (
                                    <>
                                        Complete Setup <IconCheck size={20} stroke={3} />
                                    </>
                                )}
                            </button>
                            <button
                                onClick={() => navigate("/")}
                                className="w-full mt-4 text-gray-400 text-sm font-medium hover:text-gray-600"
                            >
                                Skip for now
                            </button>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}
