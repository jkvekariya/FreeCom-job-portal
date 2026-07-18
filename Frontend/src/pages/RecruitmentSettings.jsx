import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/context/ToastContext";
import {
    IconPlus, IconList, IconUsers, IconMessage, IconSettings,
    IconMail, IconBell, IconUserPlus, IconBuilding, IconCheck,
    IconChevronRight, IconWorld, IconMailForward, IconDeviceFloppy,
    IconDotsVertical, IconTrash, IconPencil, IconRefresh
} from "@tabler/icons-react";

export default function RecruitmentSettings() {
    const navigate = useNavigate();
    const toast = useToast();
    const [activeTab, setActiveTab] = useState("general");

    const loggedUser = localStorage.getItem("user");
    const userSession = loggedUser ? JSON.parse(loggedUser) : null;

    // Local State for settings toggles
    const [emailAlerts, setEmailAlerts] = useState(true);
    const [dailySummary, setDailySummary] = useState(false);
    const [interviewAlerts, setInterviewAlerts] = useState(true);

    const sidebarItems = [
        { icon: <IconPlus size={20} />, label: "Post a Job", path: "/post-job", active: false },
        { icon: <IconList size={20} />, label: "Manage Jobs", path: "/manage-jobs", active: false },
        { icon: <IconUsers size={20} />, label: "Applicants", path: "/applicants", active: false },
        { icon: <IconMessage size={20} />, label: "Messages", path: "/messages", active: false },
        { icon: <IconSettings size={20} />, label: "Settings", path: "/settings", active: true },
    ];

    const handleSave = (section) => {
        toast.success(`${section} preferences saved successfully!`);
    };

    // Helper component for a premium animated toggle switch
    const CustomToggle = ({ checked, onChange, label, description }) => (
        <label className="flex items-start justify-between cursor-pointer group p-4 rounded-xl hover:bg-gray-50/50 border border-transparent hover:border-gray-100 transition-all">
            <div className="flex flex-col gap-1 pr-6">
                <span className="text-sm font-semibold text-gray-900 leading-none">{label}</span>
                {description && <span className="text-xs text-gray-500 leading-snug">{description}</span>}
            </div>
            <div className="relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2" style={{ backgroundColor: checked ? '#2563EB' : '#E5E7EB' }}>
                <input type="checkbox" className="sr-only" checked={checked} onChange={onChange} />
                <span className={`inline-block h-5 w-5 transform rounded-full bg-white transition duration-200 ease-in-out shadow-sm ${checked ? 'translate-x-5' : 'translate-x-1'}`} />
            </div>
        </label>
    );

    return (
        <div className="min-h-screen bg-[#F0F2F5] flex font-sans">

            {/* 🔹 SIDEBAR */}
            <aside className="w-80 bg-white border-r border-[#E5E7EB] px-6 py-8 hidden md:block sticky top-0 h-screen overflow-y-auto">
                <div className="flex items-center justify-center lg:justify-start lg:px-8 mb-12">
                    <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-200">
                        {userSession?.name?.charAt(0) || "C"}
                    </div>
                    <h1 className="hidden lg:block ml-4 text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 tracking-tight">{userSession?.name || "Company Profile"}</h1>
                </div>

                <nav className="space-y-2">
                    {sidebarItems.map((item, index) => (
                        <button
                            key={index}
                            onClick={() => navigate(item.path)}
                            className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl text-[15px] font-medium transition-all duration-200 group
                                ${item.active
                                    ? "bg-[#EFF6FF] text-[#2563EB]"
                                    : "text-[#4B5563] hover:bg-[#F3F4F6] hover:text-[#1F2937]"
                                }`}
                        >
                            <span className={item.active ? "text-[#2563EB]" : "text-[#9CA3AF] group-hover:text-[#1F2937]"}>
                                {item.icon}
                            </span>
                            {item.label}
                        </button>
                    ))}
                </nav>
            </aside>

            {/* 🔹 MAIN CONTENT */}
            <main className="flex-1 max-w-5xl mx-auto px-8 py-10 w-full">

                <header className="mb-10">
                    <h1 className="text-3xl font-bold text-[#111827] tracking-tight">Organization Settings</h1>
                    <p className="text-[#6B7280] mt-2 text-lg">Manage your recruitment infrastructure, templates, and team access.</p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">

                    {/* Left Sub-Navigation */}
                    <div className="md:col-span-3 space-y-1">
                        {[
                            { id: "general", label: "General Info", icon: <IconBuilding size={18} /> },
                            { id: "email", label: "Email Templates", icon: <IconMail size={18} /> },
                            { id: "notifications", label: "Notifications", icon: <IconBell size={18} /> },
                        ].map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold rounded-xl transition-all ${activeTab === tab.id
                                    ? "bg-white text-blue-600 shadow-sm border border-gray-100"
                                    : "text-gray-500 hover:text-gray-900 hover:bg-gray-50 border border-transparent"
                                    }`}
                            >
                                <span className={activeTab === tab.id ? "text-blue-500" : "text-gray-400"}>{tab.icon}</span>
                                {tab.label}
                                {activeTab === tab.id && <IconChevronRight size={16} className="ml-auto opacity-50" />}
                            </button>
                        ))}
                    </div>

                    {/* Right Content Area */}
                    <div className="md:col-span-9">

                        {/* GENERAL TAB */}
                        {activeTab === "general" && (
                            <div className="animate-in fade-in slide-in-from-bottom-2 duration-400">
                                <div className="bg-white rounded-2xl shadow-sm border border-[#E5E7EB] overflow-hidden">
                                    <div className="px-8 py-6 border-b border-gray-100 bg-gray-50/50">
                                        <h3 className="text-lg font-bold text-gray-900">Company Information</h3>
                                        <p className="text-sm text-gray-500 mt-1">Update your organization's core details and online presence.</p>
                                    </div>
                                    <div className="p-8 space-y-6">

                                        <div className="grid grid-cols-1 gap-6">
                                            <div>
                                                <label className="block text-sm font-semibold text-gray-700 mb-2">Display Name</label>
                                                <div className="relative">
                                                    <IconBuilding className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                                    <input type="text" defaultValue={
                                                        (() => {
                                                            const p = localStorage.getItem("company_profile");
                                                            if (p) {
                                                                const parsed = JSON.parse(p);
                                                                return parsed.name || parsed.companyName || userSession?.name || "TechCorp Inc.";
                                                            }
                                                            return userSession?.name || "TechCorp Inc.";
                                                        })()
                                                    } className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-gray-900" />
                                                </div>
                                            </div>
                                            <div>
                                                <label className="block text-sm font-semibold text-gray-700 mb-2">Company Website</label>
                                                <div className="relative">
                                                    <IconWorld className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                                    <input type="url" defaultValue={
                                                        (() => {
                                                            const p = localStorage.getItem("company_profile");
                                                            if (p) {
                                                                const parsed = JSON.parse(p);
                                                                return parsed.website || parsed.companyWebsite || "https://techcorp.inc";
                                                            }
                                                            return "https://techcorp.inc";
                                                        })()
                                                    } className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-gray-900" />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="pt-4 border-t border-gray-100 flex justify-end">
                                            <button
                                                onClick={() => handleSave("General info")}
                                                className="flex items-center gap-2 px-6 py-2.5 bg-[#2563EB] text-white text-sm font-semibold rounded-xl hover:bg-blue-700 shadow-sm transition-all hover:shadow-md"
                                            >
                                                <IconDeviceFloppy size={18} /> Save Changes
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* EMAIL TEMPLATES TAB */}
                        {activeTab === "email" && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-400">
                                <div className="bg-white rounded-2xl shadow-sm border border-[#E5E7EB] overflow-hidden">
                                    <div className="px-8 py-6 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
                                        <div>
                                            <h3 className="text-lg font-bold text-gray-900">Email Templates</h3>
                                            <p className="text-sm text-gray-500 mt-1">Standardize your communication with applicants.</p>
                                        </div>
                                        <div className="flex gap-2">
                                            <span className="px-3 py-1 bg-green-50 text-green-700 border border-green-200 text-xs font-bold rounded-full uppercase tracking-wide">Variables: {`{name}`}, {`{company}`}</span>
                                        </div>
                                    </div>

                                    <div className="p-8 space-y-8">
                                        {/* Template 1 */}
                                        <div className="group">
                                            <div className="flex justify-between items-end mb-3">
                                                <label className="block text-sm font-bold text-gray-900 flex items-center gap-2">
                                                    <IconMailForward size={18} className="text-blue-500" /> Application Received Auto-Response
                                                </label>
                                                <button className="text-xs text-blue-600 font-medium hover:underline flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity"><IconRefresh size={14} /> Reset to default</button>
                                            </div>
                                            <div className="relative rounded-xl border border-gray-200 bg-gray-50 overflow-hidden focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500 focus-within:bg-white transition-all">
                                                <div className="bg-gray-100 border-b border-gray-200 px-4 py-2 flex gap-1">
                                                    <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                                                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-400"></div>
                                                    <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
                                                </div>
                                                <textarea
                                                    rows={5}
                                                    className="w-full px-4 py-3 bg-transparent outline-none text-sm text-gray-700 resize-y min-h-[120px]"
                                                    defaultValue="Hi {name},&#10;&#10;Thanks for applying to {company}. We have received your application and will review it shortly.&#10;&#10;Best,&#10;Recruiting Team"
                                                />
                                            </div>
                                        </div>

                                        {/* Template 2 */}
                                        <div className="group">
                                            <div className="flex justify-between items-end mb-3">
                                                <label className="block text-sm font-bold text-gray-900 flex items-center gap-2">
                                                    <IconMailForward size={18} className="text-red-500" /> Standard Rejection Email
                                                </label>
                                                <button className="text-xs text-blue-600 font-medium hover:underline flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity"><IconRefresh size={14} /> Reset to default</button>
                                            </div>
                                            <div className="relative rounded-xl border border-gray-200 bg-gray-50 overflow-hidden focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500 focus-within:bg-white transition-all">
                                                <div className="bg-gray-100 border-b border-gray-200 px-4 py-2 flex gap-1">
                                                    <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                                                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-400"></div>
                                                    <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
                                                </div>
                                                <textarea
                                                    rows={5}
                                                    className="w-full px-4 py-3 bg-transparent outline-none text-sm text-gray-700 resize-y min-h-[120px]"
                                                    defaultValue="Hi {name},&#10;&#10;Thank you for your interest in {company}. Unfortunately, we have decided to move forward with other candidates at this time. We will keep your resume on file.&#10;&#10;Best,&#10;Recruiting Team"
                                                />
                                            </div>
                                        </div>

                                        <div className="pt-2 flex justify-end">
                                            <button
                                                onClick={() => handleSave("Email templates")}
                                                className="flex items-center gap-2 px-6 py-2.5 bg-[#2563EB] text-white text-sm font-semibold rounded-xl hover:bg-blue-700 shadow-sm transition-all hover:shadow-md"
                                            >
                                                <IconDeviceFloppy size={18} /> Save Templates
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* NOTIFICATIONS TAB */}
                        {activeTab === "notifications" && (
                            <div className="animate-in fade-in slide-in-from-bottom-2 duration-400">
                                <div className="bg-white rounded-2xl shadow-sm border border-[#E5E7EB] overflow-hidden">
                                    <div className="px-8 py-6 border-b border-gray-100 bg-gray-50/50">
                                        <h3 className="text-lg font-bold text-gray-900">Alert Preferences</h3>
                                        <p className="text-sm text-gray-500 mt-1">Control how and when you receive recruitment updates.</p>
                                    </div>
                                    <div className="p-8">
                                        <div className="space-y-2 mb-8 border border-gray-100 rounded-2xl p-2 bg-white">
                                            <CustomToggle
                                                checked={emailAlerts}
                                                onChange={() => setEmailAlerts(!emailAlerts)}
                                                label="New Application Alerts"
                                                description="Receive an email immediately when a candidate submits a new application."
                                            />
                                            <div className="h-px bg-gray-100 mx-4"></div>
                                            <CustomToggle
                                                checked={dailySummary}
                                                onChange={() => setDailySummary(!dailySummary)}
                                                label="Daily Digest Summary"
                                                description="Get a single email at 8:00 AM summarizing all previous day activities."
                                            />
                                            <div className="h-px bg-gray-100 mx-4"></div>
                                            <CustomToggle
                                                checked={interviewAlerts}
                                                onChange={() => setInterviewAlerts(!interviewAlerts)}
                                                label="Interview Confirmations"
                                                description="Notify me when an applicant officially accepts or reschedules an interview."
                                            />
                                        </div>

                                        <div className="flex justify-end">
                                            <button
                                                onClick={() => handleSave("Notification")}
                                                className="flex items-center gap-2 px-6 py-2.5 bg-[#2563EB] text-white text-sm font-semibold rounded-xl hover:bg-blue-700 shadow-sm transition-all hover:shadow-md"
                                            >
                                                <IconCheck size={18} /> Update Preferences
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}
