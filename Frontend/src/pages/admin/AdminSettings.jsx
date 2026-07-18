import { useState } from "react";
import { IconDeviceFloppy, IconLock, IconBell, IconUsers, IconSettings, IconToggleRight, IconToggleLeft } from "@tabler/icons-react";

export default function AdminSettings() {
    const [activeTab, setActiveTab] = useState("general");
    const [notificationEmail, setNotificationEmail] = useState(true);
    const [maintenanceMode, setMaintenanceMode] = useState(false);

    const tabs = [
        { id: "general", label: "General", icon: <IconSettings size={20} /> },
        { id: "security", label: "Security", icon: <IconLock size={20} /> },
        { id: "notifications", label: "Notifications", icon: <IconBell size={20} /> },
        { id: "team", label: "Team Members", icon: <IconUsers size={20} /> },
    ];

    return (
        <div className="max-w-5xl mx-auto space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">Platform Settings</h1>

            <div className="flex gap-6 flex-col lg:flex-row">
                {/* 🔹 TABS SIDEBAR */}
                <div className="w-full lg:w-64 flex-shrink-0">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`w-full flex items-center gap-3 px-4 py-3.5 text-sm font-medium transition-colors border-l-4
                                ${activeTab === tab.id
                                        ? "bg-blue-50 text-blue-700 border-blue-600"
                                        : "text-gray-600 hover:bg-gray-50 border-transparent"
                                    }`}
                            >
                                {tab.icon}
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* 🔹 CONTENT AREA */}
                <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-200 p-8 min-h-[500px]">
                    {/* GENERAL TAB */}
                    {activeTab === "general" && (
                        <div className="space-y-8 animate-in fade-in duration-300">
                            <div>
                                <h2 className="text-xl font-bold text-gray-900 mb-1">General Settings</h2>
                                <p className="text-gray-500 text-sm">Manage basic platform configuration.</p>
                            </div>

                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Platform Name</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
                                        defaultValue="FreCom"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Support Email</label>
                                    <input
                                        type="email"
                                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
                                        defaultValue="support@frecom.com"
                                    />
                                </div>

                                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg bg-gray-50">
                                    <div>
                                        <h3 className="font-medium text-gray-900">Maintenance Mode</h3>
                                        <p className="text-sm text-gray-500">Temporarily disable access to the platform.</p>
                                    </div>
                                    <button
                                        onClick={() => setMaintenanceMode(!maintenanceMode)}
                                        className={`transition-colors ${maintenanceMode ? "text-blue-600" : "text-gray-400"}`}
                                    >
                                        {maintenanceMode ? <IconToggleRight size={40} /> : <IconToggleLeft size={40} />}
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* SECURITY TAB */}
                    {activeTab === "security" && (
                        <div className="space-y-8 animate-in fade-in duration-300">
                            <div>
                                <h2 className="text-xl font-bold text-gray-900 mb-1">Security Settings</h2>
                                <p className="text-gray-500 text-sm">Configure security policies and access controls.</p>
                            </div>

                            <div className="space-y-6">
                                <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                                    <h3 className="font-bold text-yellow-800 text-sm mb-1">Password Policy</h3>
                                    <p className="text-yellow-700 text-sm">Passwords must be at least 12 characters long and include special characters.</p>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Session Timeout (minutes)</label>
                                    <select className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none bg-white">
                                        <option>15 minutes</option>
                                        <option>30 minutes</option>
                                        <option>1 hour</option>
                                        <option>4 hours</option>
                                    </select>
                                </div>

                                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                                    <div>
                                        <h3 className="font-medium text-gray-900">Two-Factor Authentication (2FA)</h3>
                                        <p className="text-sm text-gray-500">Enforce 2FA for all admin accounts.</p>
                                    </div>
                                    <button className="text-gray-400">
                                        <IconToggleLeft size={40} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* NOTIFICATIONS TAB */}
                    {activeTab === "notifications" && (
                        <div className="space-y-8 animate-in fade-in duration-300">
                            <div>
                                <h2 className="text-xl font-bold text-gray-900 mb-1">Notifications</h2>
                                <p className="text-gray-500 text-sm">Manage email and system alerts.</p>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-center justify-between py-3 border-b border-gray-100">
                                    <span className="text-gray-800">New User Registrations</span>
                                    <button onClick={() => setNotificationEmail(!notificationEmail)} className={notificationEmail ? "text-blue-600" : "text-gray-400"}>
                                        {notificationEmail ? <IconToggleRight size={40} /> : <IconToggleLeft size={40} />}
                                    </button>
                                </div>
                                <div className="flex items-center justify-between py-3 border-b border-gray-100">
                                    <span className="text-gray-800">New Company Applications</span>
                                    <button className="text-blue-600">
                                        <IconToggleRight size={40} />
                                    </button>
                                </div>
                                <div className="flex items-center justify-between py-3 border-b border-gray-100">
                                    <span className="text-gray-800">Reported Content Alerts</span>
                                    <button className="text-blue-600">
                                        <IconToggleRight size={40} />
                                    </button>
                                </div>
                                <div className="flex items-center justify-between py-3">
                                    <span className="text-gray-800">System Updates & Maintenance</span>
                                    <button className="text-gray-400">
                                        <IconToggleLeft size={40} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* TEAM TAB */}
                    {activeTab === "team" && (
                        <div className="space-y-8 animate-in fade-in duration-300">
                            <div className="flex justify-between items-center">
                                <div>
                                    <h2 className="text-xl font-bold text-gray-900 mb-1">Team Members</h2>
                                    <p className="text-gray-500 text-sm">Manage admin access and roles.</p>
                                </div>
                                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                                    + Add Member
                                </button>
                            </div>

                            <div className="border border-gray-200 rounded-lg overflow-hidden">
                                <table className="w-full text-left text-sm">
                                    <thead className="bg-gray-50 border-b border-gray-200">
                                        <tr>
                                            <th className="px-6 py-3 font-semibold text-gray-700">Name</th>
                                            <th className="px-6 py-3 font-semibold text-gray-700">Role</th>
                                            <th className="px-6 py-3 font-semibold text-gray-700">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        <tr className="hover:bg-gray-50">
                                            <td className="px-6 py-4 font-medium text-gray-900">Admin User</td>
                                            <td className="px-6 py-4 text-gray-500">Super Admin</td>
                                            <td className="px-6 py-4 text-green-600 font-medium">Active</td>
                                        </tr>
                                        <tr className="hover:bg-gray-50">
                                            <td className="px-6 py-4 font-medium text-gray-900">Support Team</td>
                                            <td className="px-6 py-4 text-gray-500">Moderator</td>
                                            <td className="px-6 py-4 text-green-600 font-medium">Active</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {/* SAVE BUTTON */}
                    <div className="mt-10 pt-6 border-t border-gray-200 flex justify-end">
                        <button className="flex items-center gap-2 px-6 py-2.5 bg-gray-900 text-white font-medium rounded-lg hover:bg-black transition-colors shadow-lg shadow-gray-200">
                            <IconDeviceFloppy size={20} />
                            Save Changes
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
}
