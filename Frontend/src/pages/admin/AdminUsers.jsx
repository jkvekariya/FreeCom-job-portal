import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { IconSearch, IconEye, IconLoader2, IconUsers } from "@tabler/icons-react";

const API_BASE = "http://localhost:4000";

export default function AdminUsers() {
    const navigate = useNavigate();
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchInput, setSearchInput] = useState("");

    const fetchUsers = useCallback(async (q = "") => {
        setLoading(true);
        setError(null);
        try {
            const res = await fetch(`${API_BASE}/api/admin/users?search=${encodeURIComponent(q)}`);
            if (!res.ok) throw new Error("Failed to fetch users");
            const data = await res.json();
            setUsers(data.users);
        } catch (err) {
            console.error(err);
            setError("Could not load users. Is the backend running?");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            fetchUsers(searchInput.trim());
        }, 300);

        return () => clearTimeout(delayDebounceFn);
    }, [searchInput, fetchUsers]);

    const handleSearch = (e) => {
        e.preventDefault();
    };

    const getStatusColor = (status) => {
        switch (status) {
            case "Active": return "bg-green-50 text-green-700 border-green-200";
            case "Suspended": return "bg-red-50 text-red-700 border-red-200";
            case "Pending": return "bg-yellow-50 text-yellow-700 border-yellow-200";
            default: return "bg-gray-100 text-gray-600 border-gray-200";
        }
    };

    return (
        <div className="space-y-6">

            {/* TOOLBAR */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                <form onSubmit={handleSearch} className="relative w-full md:w-96">
                    <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search by name or email..."
                        value={searchInput}
                        onChange={(e) => setSearchInput(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                    />
                </form>
                <div className="flex items-center gap-3 w-full md:w-auto">
                    <span className="text-sm text-gray-500">
                        {loading ? "Loading…" : `${users.length} user${users.length !== 1 ? "s" : ""}`}
                    </span>
                </div>
            </div>

            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-5 py-3 rounded-xl">{error}</div>
            )}

            {/* USERS TABLE */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 border-b border-gray-200">
                            <tr>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">User</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Role / Company</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Applications</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Joined</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {loading ? (
                                Array(5).fill(0).map((_, i) => (
                                    <tr key={i} className="animate-pulse">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-9 h-9 rounded-full bg-gray-100" />
                                                <div className="space-y-1">
                                                    <div className="h-4 bg-gray-100 rounded w-28" />
                                                    <div className="h-3 bg-gray-100 rounded w-36" />
                                                </div>
                                            </div>
                                        </td>
                                        {[...Array(5)].map((_, j) => (
                                            <td key={j} className="px-6 py-4"><div className="h-4 bg-gray-100 rounded w-20" /></td>
                                        ))}
                                    </tr>
                                ))
                            ) : users.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="px-6 py-16 text-center">
                                        <IconUsers className="mx-auto text-gray-300 mb-3" size={36} />
                                        <p className="text-sm text-gray-400">
                                            {search ? `No users found for "${search}"` : "No users found"}
                                        </p>
                                    </td>
                                </tr>
                            ) : (
                                users.map((user) => (
                                    <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-9 h-9 rounded-full bg-blue-50 flex items-center justify-center text-sm font-bold text-blue-600">
                                                    {user.name?.[0]?.toUpperCase() || "?"}
                                                </div>
                                                <div>
                                                    <div className="font-semibold text-gray-900 text-sm">{user.name}</div>
                                                    <div className="text-xs text-gray-500">{user.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-sm text-gray-700">{user.role}</div>
                                            {user.company && <div className="text-xs text-gray-400">{user.company}</div>}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-600">{user.applications}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wide border ${getStatusColor(user.status)}`}>
                                                {user.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-500">{user.joined}</td>
                                        <td className="px-6 py-4 text-right">
                                            <button
                                                onClick={() => navigate(`/admin/users/${user.id}`)}
                                                className="p-1.5 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                                title="View"
                                            >
                                                <IconEye size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

        </div>
    );
}
