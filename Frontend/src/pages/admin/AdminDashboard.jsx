import { useState, useEffect } from "react";
import {
    IconUsers, IconBuildingSkyscraper, IconBriefcase, IconClipboardList,
    IconArrowUpRight, IconArrowDownRight, IconLoader2
} from "@tabler/icons-react";
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid,
    Tooltip as RechartsTooltip, ResponsiveContainer, BarChart, Bar
} from 'recharts';

const API_BASE = "http://localhost:4000";

const BADGE_COLORS = {
    blue: "text-blue-600 bg-blue-50",
    purple: "text-purple-600 bg-purple-50",
    orange: "text-orange-600 bg-orange-50",
    green: "text-green-600 bg-green-50",
};

export default function AdminDashboard() {
    const [stats, setStats] = useState(null);
    const [growthData, setGrowthData] = useState([]);
    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchAll = async () => {
            setLoading(true);
            setError(null);
            try {
                const [dashRes, actRes] = await Promise.all([
                    fetch(`${API_BASE}/api/admin/dashboard`),
                    fetch(`${API_BASE}/api/admin/activities`),
                ]);
                if (!dashRes.ok || !actRes.ok) throw new Error("Failed to fetch admin data");
                const dashData = await dashRes.json();
                const actData = await actRes.json();
                setStats(dashData.stats);
                setGrowthData(dashData.growthData);
                setActivities(actData.activities);
            } catch (err) {
                console.error(err);
                setError("Could not load dashboard data. Is the backend running?");
            } finally {
                setLoading(false);
            }
        };
        fetchAll();
    }, []);

    const statCards = stats
        ? [
            {
                label: "Total Users",
                value: stats.totalUsers.toLocaleString(),
                change: stats.userChange,
                trend: stats.userChange.startsWith("+") ? "up" : "down",
                icon: <IconUsers className="text-blue-600" size={24} />,
                bg: "bg-blue-50",
            },
            {
                label: "Total Companies",
                value: stats.totalCompanies.toLocaleString(),
                change: "—",
                trend: "up",
                icon: <IconBuildingSkyscraper className="text-purple-600" size={24} />,
                bg: "bg-purple-50",
            },
            {
                label: "Active Jobs",
                value: stats.activeJobs.toLocaleString(),
                change: stats.jobChange,
                trend: stats.jobChange.startsWith("+") ? "up" : "down",
                icon: <IconBriefcase className="text-orange-600" size={24} />,
                bg: "bg-orange-50",
            },
            {
                label: "Total Applications",
                value: stats.totalApplications.toLocaleString(),
                change: "—",
                trend: "up",
                icon: <IconClipboardList className="text-green-600" size={24} />,
                bg: "bg-green-50",
            },
        ]
        : [];

    return (
        <div className="space-y-8">

            {/* ERROR BANNER */}
            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-5 py-3 rounded-xl">
                    {error}
                </div>
            )}

            {/* STATS GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {loading
                    ? Array(4).fill(0).map((_, i) => (
                        <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm animate-pulse">
                            <div className="h-10 bg-gray-100 rounded-xl w-10 mb-4" />
                            <div className="h-7 bg-gray-100 rounded w-24 mb-2" />
                            <div className="h-4 bg-gray-100 rounded w-32" />
                        </div>
                    ))
                    : statCards.map((stat, index) => (
                        <div key={index} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-start mb-4">
                                <div className={`p-3 rounded-xl ${stat.bg}`}>{stat.icon}</div>
                                <div className={`flex items-center text-sm font-medium ${stat.trend === "up" ? "text-green-600" : "text-red-500"}`}>
                                    {stat.change}
                                    {stat.change !== "—" && (stat.trend === "up" ? <IconArrowUpRight size={16} /> : <IconArrowDownRight size={16} />)}
                                </div>
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
                            <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
                        </div>
                    ))
                }
            </div>

            {/* CHARTS SECTION */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {/* USER GROWTH CHART */}
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <h3 className="text-lg font-bold text-gray-900 mb-6">User Growth</h3>
                    <div className="h-80 w-full">
                        {loading ? (
                            <div className="h-full flex items-center justify-center text-gray-400">
                                <IconLoader2 className="animate-spin" size={32} />
                            </div>
                        ) : (
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={growthData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#2563EB" stopOpacity={0.1} />
                                            <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} dy={10} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} allowDecimals={false} />
                                    <RechartsTooltip
                                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                        formatter={(value) => [value, "New Users"]}
                                    />
                                    <Area type="monotone" dataKey="users" stroke="#2563EB" strokeWidth={3} fillOpacity={1} fill="url(#colorUsers)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        )}
                    </div>
                </div>

                {/* JOB POSTINGS CHART */}
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <h3 className="text-lg font-bold text-gray-900 mb-6">Job Postings</h3>
                    <div className="h-80 w-full">
                        {loading ? (
                            <div className="h-full flex items-center justify-center text-gray-400">
                                <IconLoader2 className="animate-spin" size={32} />
                            </div>
                        ) : (
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={growthData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} dy={10} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} allowDecimals={false} />
                                    <RechartsTooltip
                                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                        formatter={(value) => [value, "Jobs Posted"]}
                                        cursor={{ fill: '#F3F4F6' }}
                                    />
                                    <Bar dataKey="jobs" fill="#8B5CF6" radius={[6, 6, 0, 0]} barSize={40} />
                                </BarChart>
                            </ResponsiveContainer>
                        )}
                    </div>
                </div>

            </div>

            {/* RECENT ACTIVITY */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900 mb-6">Recent Activity</h3>
                <div className="space-y-4">
                    {loading
                        ? Array(5).fill(0).map((_, i) => (
                            <div key={i} className="flex items-center justify-between border-b border-gray-50 pb-4 last:border-0 animate-pulse">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-gray-100" />
                                    <div className="space-y-2">
                                        <div className="h-4 bg-gray-100 rounded w-40" />
                                        <div className="h-3 bg-gray-100 rounded w-24" />
                                    </div>
                                </div>
                                <div className="h-6 bg-gray-100 rounded-full w-20" />
                            </div>
                        ))
                        : activities.length === 0
                            ? (
                                <p className="text-sm text-gray-400 text-center py-6">No recent activity found.</p>
                            )
                            : activities.map((act) => (
                                <div key={act.id} className="flex items-center justify-between border-b border-gray-50 pb-4 last:border-0 last:pb-0">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-lg">
                                            {act.emoji}
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-gray-900">{act.title}</p>
                                            <p className="text-xs text-gray-500 truncate max-w-xs">{act.subtitle} · {act.timeAgo}</p>
                                        </div>
                                    </div>
                                    <span className={`text-xs font-semibold px-3 py-1 rounded-full ${BADGE_COLORS[act.badgeColor] ?? "text-gray-600 bg-gray-50"}`}>
                                        {act.badge}
                                    </span>
                                </div>
                            ))
                    }
                </div>
            </div>

        </div>
    );
}
