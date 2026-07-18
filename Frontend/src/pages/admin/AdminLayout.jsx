import { useState, useEffect } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import {
    IconLayoutDashboard, IconUsers, IconBuildingSkyscraper, IconBriefcase, IconSettings, IconLogout, IconSearch, IconMenu2, IconShield, IconTicket, IconChartPie, IconBroadcast
} from "@tabler/icons-react";

export default function AdminLayout() {
    const navigate = useNavigate();
    const location = useLocation();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    useEffect(() => {
        const isAuthenticated = localStorage.getItem("adminAuthenticated");
        if (!isAuthenticated) {
            navigate("/admin/login");
        }
    }, [navigate]);

    const handleSignOut = () => {
        localStorage.removeItem("adminAuthenticated");
        navigate("/admin/login");
    };


    const sidebarItems = [
        { icon: <IconLayoutDashboard size={20} />, label: "Dashboard", path: "/admin/dashboard" },
        { icon: <IconUsers size={20} />, label: "Users", path: "/admin/users" },
        { icon: <IconBuildingSkyscraper size={20} />, label: "Companies", path: "/admin/companies" },
        // { icon: <IconShield size={20} />, label: "Moderation", path: "/admin/moderation" },
        { icon: <IconTicket size={20} />, label: "Support", path: "/admin/support" },
        { icon: <IconChartPie size={20} />, label: "Analytics", path: "/admin/analytics" },
        // { icon: <IconBroadcast size={20} />, label: "Broadcast", path: "/admin/broadcast" },
        { icon: <IconBriefcase size={20} />, label: "Jobs", path: "/admin/jobs" },
        // { icon: <IconSettings size={20} />, label: "Settings", path: "/admin/settings" },
    ];

    return (
        <div className="min-h-screen bg-[#F8F9FA] flex font-sans text-[#111827]">

            {/* MOBILE SIDEBAR OVERLAY */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* SIDEBAR */}
            <aside className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 bg-[#0F172A] text-white transition-transform duration-300 ease-in-out border-r border-white/5
                ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
            `}>
                <div className="h-full flex flex-col">
                    {/* LOGO */}
                    <div className="h-16 flex items-center px-6 border-b border-gray-800">
                        <span className="text-xl font-bold tracking-tight">FreCom<span className="text-blue-500">Admin</span></span>
                    </div>

                    {/* NAV */}
                    <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
                        {sidebarItems.map((item, index) => {
                            const isActive = location.pathname === item.path;
                            return (
                                <button
                                    key={index}
                                    onClick={() => navigate(item.path)}
                                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors
                                    ${isActive
                                            ? "bg-blue-600 text-white"
                                            : "text-gray-400 hover:bg-gray-800 hover:text-white"
                                        }`}
                                >
                                    {item.icon}
                                    {item.label}
                                </button>
                            );
                        })}
                    </nav>

                    {/* FOOTER */}
                    <div className="p-4 border-t border-gray-800">
                        <button
                            onClick={handleSignOut}
                            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-red-400 hover:bg-gray-800 hover:text-red-300 transition-colors"
                        >
                            <IconLogout size={20} />
                            Sign Out
                        </button>
                    </div>
                </div>
            </aside>

            {/* MAIN CONTENT WRAPPER */}
            <div className="flex-1 flex flex-col min-w-0">

                {/* TOP HEADER */}
                <header className="h-16 bg-white border-b border-[#E5E7EB] flex items-center justify-between px-4 lg:px-8 sticky top-0 z-30">
                    <div className="flex items-center gap-4">
                        <button
                            className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                            onClick={() => setSidebarOpen(true)}
                        >
                            <IconMenu2 size={24} />
                        </button>
                        <h2 className="text-lg font-semibold text-gray-800 hidden md:block">
                            {sidebarItems.find(i => i.path === location.pathname)?.label || "Overview"}
                        </h2>
                    </div>

                    <div className="flex items-center gap-4">
                        {/* <div className="relative hidden md:block">
                            <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input
                                type="text"
                                placeholder="Search..."
                                className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all w-64"
                            />
                        </div> */}
                        <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-xs ring-2 ring-white shadow-sm">
                            AD
                        </div>
                    </div>
                </header>

                {/* PAGE CONTENT */}
                <main className="flex-1 p-4 lg:p-8 overflow-y-auto">
                    <Outlet />
                </main>

            </div>

        </div>
    );
}
