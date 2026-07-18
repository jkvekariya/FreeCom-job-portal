import { useState, useEffect } from "react";
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    BarChart, Bar, PieChart, Pie, Cell, Legend
} from 'recharts';
import {
    IconUsers, IconBuildingSkyscraper, IconBriefcase, IconClipboardList,
    IconLoader2, IconTrendingUp
} from '@tabler/icons-react';

const API_BASE = "http://localhost:4000";

const PIE_COLORS = ["#2563EB", "#8B5CF6", "#10B981", "#F59E0B", "#EF4444", "#6B7280"];

const STATUS_COLORS = {
    Pending: "#F59E0B",
    Reviewing: "#3B82F6",
    Interview: "#8B5CF6",
    Hired: "#10B981",
    Rejected: "#EF4444",
};

function StatCard({ icon, label, value, bg, loading }) {
    if (loading) {
        return (
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm animate-pulse">
                <div className="h-10 bg-gray-100 rounded-xl w-10 mb-4" />
                <div className="h-7 bg-gray-100 rounded w-24 mb-2" />
                <div className="h-4 bg-gray-100 rounded w-32" />
            </div>
        );
    }
    return (
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <div className={`p-3 rounded-xl ${bg} inline-flex mb-4`}>{icon}</div>
            <div className="text-3xl font-bold text-gray-900 mb-1">{value?.toLocaleString() ?? "—"}</div>
            <div className="text-sm text-gray-500 font-medium">{label}</div>
        </div>
    );
}

function ChartSkeleton() {
    return (
        <div className="h-[300px] flex items-center justify-center text-gray-300">
            <IconLoader2 className="animate-spin" size={32} />
        </div>
    );
}

export default function AdminAnalytics() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetch_ = async () => {
            setLoading(true);
            try {
                const res = await fetch(`${API_BASE}/api/admin/analytics`);
                if (!res.ok) throw new Error("Failed to fetch analytics");
                setData(await res.json());
            } catch (e) {
                setError("Could not load analytics. Is the backend running?");
            } finally {
                setLoading(false);
            }
        };
        fetch_();
    }, []);

    const ov = data?.overview;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900">Platform Analytics</h1>
                <div className="text-sm text-gray-400">Last 6 months</div>
            </div>

            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-5 py-3 rounded-xl">{error}</div>
            )}

            {/* OVERVIEW CARDS */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard loading={loading} bg="bg-blue-50" label="Total Users" value={ov?.totalUsers}
                    icon={<IconUsers className="text-blue-600" size={22} />} />
                <StatCard loading={loading} bg="bg-purple-50" label="Total Companies" value={ov?.totalCompanies}
                    icon={<IconBuildingSkyscraper className="text-purple-600" size={22} />} />
                <StatCard loading={loading} bg="bg-orange-50" label="Total Jobs" value={ov?.totalJobs}
                    icon={<IconBriefcase className="text-orange-600" size={22} />} />
                <StatCard loading={loading} bg="bg-green-50" label="Total Applications" value={ov?.totalApplications}
                    icon={<IconClipboardList className="text-green-600" size={22} />} />
            </div>

            {/* CHARTS ROW 1 — Growth + Application Status */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {/* Platform Growth Area Chart */}
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                    <h3 className="font-bold text-gray-900 mb-6">Platform Growth (6 Months)</h3>
                    {loading ? <ChartSkeleton /> : (
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={data?.growthData}>
                                    <defs>
                                        <linearGradient id="gUsers" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#2563EB" stopOpacity={0.15} />
                                            <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="gJobs" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.15} />
                                            <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="gApps" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#10B981" stopOpacity={0.15} />
                                            <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} dy={10} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} allowDecimals={false} />
                                    <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                                    <Legend />
                                    <Area type="monotone" dataKey="users" name="Users" stroke="#2563EB" strokeWidth={2} fillOpacity={1} fill="url(#gUsers)" />
                                    <Area type="monotone" dataKey="jobs" name="Jobs" stroke="#8B5CF6" strokeWidth={2} fillOpacity={1} fill="url(#gJobs)" />
                                    <Area type="monotone" dataKey="applications" name="Applications" stroke="#10B981" strokeWidth={2} fillOpacity={1} fill="url(#gApps)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    )}
                </div>

                {/* Application Status Pie */}
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                    <h3 className="font-bold text-gray-900 mb-6">Application Status Distribution</h3>
                    {loading ? <ChartSkeleton /> : (
                        data?.statusData?.length === 0 ? (
                            <div className="h-[300px] flex items-center justify-center text-gray-400 text-sm">No applications yet</div>
                        ) : (
                            <div className="h-[300px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={data?.statusData}
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={75}
                                            outerRadius={105}
                                            paddingAngle={4}
                                            dataKey="value"
                                        >
                                            {data?.statusData?.map((entry, index) => (
                                                <Cell key={index} fill={STATUS_COLORS[entry.name] || PIE_COLORS[index % PIE_COLORS.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                                        <Legend verticalAlign="bottom" height={36} />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                        )
                    )}
                </div>
            </div>

            {/* CHARTS ROW 2 — Monthly Bar + Industry Pie */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {/* Monthly Signups Bar */}
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                    <h3 className="font-bold text-gray-900 mb-6">New Users vs New Companies (Monthly)</h3>
                    {loading ? <ChartSkeleton /> : (
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={data?.growthData}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} dy={10} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} allowDecimals={false} />
                                    <Tooltip cursor={{ fill: 'rgba(0,0,0,0.04)' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                                    <Legend />
                                    <Bar dataKey="users" name="New Users" fill="#2563EB" radius={[4, 4, 0, 0]} />
                                    <Bar dataKey="companies" name="New Companies" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    )}
                </div>

                {/* Job Industry Distribution */}
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                    <h3 className="font-bold text-gray-900 mb-6">Companies by Industry</h3>
                    {loading ? <ChartSkeleton /> : (
                        data?.industryData?.length === 0 ? (
                            <div className="h-[300px] flex items-center justify-center text-gray-400 text-sm">No jobs posted yet</div>
                        ) : (
                            <div className="h-[300px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={data?.industryData}
                                            cx="50%"
                                            cy="50%"
                                            outerRadius={105}
                                            paddingAngle={3}
                                            dataKey="value"
                                        >
                                            {data?.industryData?.map((_, index) => (
                                                <Cell key={index} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                                        <Legend verticalAlign="bottom" height={36} />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                        )
                    )}
                </div>
            </div>

        </div>
    );
}
