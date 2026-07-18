import { useState } from "react";
import { IconCheck, IconStar, IconRocket, IconBuildingSkyscraper, IconUser } from "@tabler/icons-react";
import { usePremium } from "@/context/PremiumContext";
import { useToast } from "@/context/ToastContext";
import { useNavigate } from "react-router-dom";

export default function Pricing() {
    const { isPremium, upgradeToPremium, userRole } = usePremium();
    const navigate = useNavigate();
    const toast = useToast();
    const [billingCycle, setBillingCycle] = useState("monthly"); // 'monthly' | 'yearly'
    const [processing, setProcessing] = useState(false);

    const handleUpgrade = (planName) => {
        if (isPremium) return;

        setProcessing(true);

        // Simulate payment processing
        setTimeout(() => {
            setProcessing(false);
            upgradeToPremium();
            toast.success(`Successfully upgraded to ${planName}!`);
            navigate(userRole === 'company' ? '/company/view' : '/profile/view');
        }, 2000);
    };

    const plans = {
        user: [
            {
                name: "Free",
                price: "$0",
                description: "For casual job seekers.",
                features: [
                    "Search and apply to jobs",
                    "Basic profile visibility",
                    "Job alerts (limited)",
                ],
                recommended: false,
                cta: "Current Plan",
                action: null
            },
            {
                name: "Pro Career",
                price: billingCycle === "monthly" ? "$12" : "$120",
                period: billingCycle === "monthly" ? "/mo" : "/yr",
                description: "Supercharge your job search with AI.",
                features: [
                    "Everything in Free",
                    "AI Resume Analyzer",
                    "Featured Profile (3x visibility)",
                    "Priority Applications",
                    "Salary Insights",
                    "Premium Gold Badge",
                ],
                recommended: true,
                cta: isPremium ? "Active Plan" : "Upgrade to Pro",
                action: () => handleUpgrade("Pro Career")
            }
        ],
        company: [
            {
                name: "Basic",
                price: "$0",
                description: "For small teams just starting.",
                features: [
                    "Post up to 2 active jobs",
                    "Basic candidate management",
                    "Standard support",
                ],
                recommended: false,
                cta: "Current Plan",
                action: null
            },
            {
                name: "Business Class",
                price: billingCycle === "monthly" ? "$49" : "$490",
                period: billingCycle === "monthly" ? "/mo" : "/yr",
                description: "Scale your hiring with AI & Analytics.",
                features: [
                    "Unlimited Job Posts",
                    "Verified Company Badge",
                    "AI Candidate Matching",
                    "Featured Job Posts",
                    "Advanced Analytics",
                    "Dedicated Account Manager",
                ],
                recommended: true,
                cta: isPremium ? "Active Plan" : "Upgrade to Business",
                action: () => handleUpgrade("Business Class")
            }
        ]
    };

    const activePlans = userRole === 'company' ? plans.company : plans.user;

    return (
        <div className="min-h-screen bg-[#F8FAFC] py-20 px-6 font-sans">
            <div className="max-w-5xl mx-auto text-center">

                {/* HEADLINE */}
                <div className="mb-12">
                    <span className="inline-block py-1 px-3 rounded-full bg-blue-100 text-blue-600 text-sm font-bold mb-4">
                        {userRole === 'company' ? "For Company" : "For Job Seeker"}
                    </span>
                    <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
                        Unlock your full potential with <span className="text-[#1A75E8]">Premium</span>
                    </h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Get access to exclusive AI tools, insights, and visibility to reach your goals faster.
                    </p>
                </div>

                {/* TOGGLE */}
                <div className="flex justify-center items-center gap-4 mb-16">
                    <span className={`text-sm font-medium ${billingCycle === 'monthly' ? 'text-gray-900' : 'text-gray-500'}`}>Monthly</span>
                    <button
                        onClick={() => setBillingCycle(prev => prev === 'monthly' ? 'yearly' : 'monthly')}
                        className="w-14 h-8 bg-gray-200 rounded-full p-1 relative transition-colors duration-300 focus:outline-none"
                    >
                        <div className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-transform duration-300 ${billingCycle === 'yearly' ? 'translate-x-6' : ''}`}></div>
                    </button>
                    <span className={`text-sm font-medium ${billingCycle === 'yearly' ? 'text-gray-900' : 'text-gray-500'}`}>
                        Yearly <span className="text-green-600 text-xs font-bold ml-1">(Save 20%)</span>
                    </span>
                </div>

                {/* CARDS */}
                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {activePlans.map((plan, index) => (
                        <div
                            key={index}
                            className={`relative bg-white rounded-3xl p-8 border-2 transition-transform duration-300 hover:-translate-y-1
                                ${plan.recommended
                                    ? "border-[#1A75E8] shadow-2xl shadow-blue-900/10 z-10 scale-105"
                                    : "border-gray-100 shadow-xl text-gray-500"
                                }
                            `}
                        >
                            {plan.recommended && (
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#1A75E8] text-white px-4 py-1 rounded-full text-sm font-bold shadow-md flex items-center gap-1">
                                    <IconStar size={14} fill="white" /> Most Popular
                                </div>
                            )}

                            <div className="mb-8 text-left">
                                <h3 className={`text-2xl font-bold mb-2 ${plan.recommended ? "text-[#1A75E8]" : "text-gray-900"}`}>{plan.name}</h3>
                                <p className="text-sm text-gray-500 mb-6 min-h-[40px]">{plan.description}</p>
                                <div className="flex items-baseline">
                                    <span className="text-5xl font-extrabold text-gray-900">{plan.price}</span>
                                    {plan.period && <span className="text-gray-500 font-medium ml-1">{plan.period}</span>}
                                </div>
                            </div>

                            <ul className="text-left space-y-4 mb-8">
                                {plan.features.map((feature, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <div className={`p-1 rounded-full mt-0.5 shrink-0 ${plan.recommended ? "bg-blue-100 text-[#1A75E8]" : "bg-gray-100 text-gray-500"}`}>
                                            <IconCheck size={14} stroke={3} />
                                        </div>
                                        <span className={`text-sm font-medium ${plan.recommended ? "text-gray-700" : "text-gray-500"}`}>{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <button
                                onClick={plan.action}
                                disabled={!plan.action || isPremium || processing}
                                className={`w-full py-4 rounded-xl font-bold transition-all
                                    ${plan.recommended
                                        ? "bg-[#1A75E8] text-white hover:bg-[#1557b0] shadow-lg shadow-blue-500/30"
                                        : "bg-gray-100 text-gray-400 cursor-default"
                                    }
                                    ${processing ? "opacity-70 cursor-wait" : ""}
                                `}
                            >
                                {processing && plan.recommended ? (
                                    <span className="flex items-center justify-center gap-2">
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                        Processing...
                                    </span>
                                ) : (
                                    plan.cta
                                )}
                            </button>
                        </div>
                    ))}
                </div>

                <p className="mt-12 text-sm text-gray-400">
                    Secure payment powered by Stripe. cancel anytime.
                </p>

            </div>
        </div>
    );
}
