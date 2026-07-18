import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
    IconArrowLeft, IconMail, IconPhone, IconMapPin, IconCalendar,
    IconBan, IconCheck, IconTrash, IconBriefcase
} from "@tabler/icons-react";
import { useToast } from "@/context/ToastContext";

export default function AdminUserDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState("overview");
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchUser = async () => {
            setLoading(true);
            setError(null);
            try {
                const res = await fetch(`http://localhost:4000/api/admin/users/${id}`);
                if (!res.ok) throw new Error("Failed to load user details");
                const data = await res.json();
                setUser(data.user);
            } catch (err) {
                console.error(err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchUser();
    }, [id]);

    const handleStatusChange = (newStatus) => {
        setUser(prev => ({ ...prev, status: newStatus }));
        toast.success(`User marked as ${newStatus}`);
    };

    const handleDelete = () => {
        if (confirm("Are you sure you want to permanently delete this user?")) {
            toast.success("User deleted successfully");
            navigate("/admin/users");
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case "Active": return "bg-green-100 text-green-700 border-green-200";
            case "Suspended": return "bg-red-100 text-red-700 border-red-200";
            default: return "bg-gray-100 text-gray-700 border-gray-200";
        }
    };

    if (loading) return (
        <div className="flex flex-col items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
            <p className="text-gray-500 font-medium">Loading user details...</p>
        </div>
    );

    if (error) return (
        <div className="max-w-xl mx-auto py-20 text-center">
            <h2 className="text-xl font-bold text-gray-900 mb-2">Error Loading Data</h2>
            <p className="text-gray-500 mb-6">{error}</p>
            <button
                onClick={() => navigate("/admin/users")}
                className="px-6 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors"
            >
                Back to Users
            </button>
        </div>
    );

    if (!user) return null;

    return (
        <div className="space-y-6 animate-in fade-in duration-300">

            {/* HEADER */}
            <div className="flex items-center gap-4">
                <button
                    onClick={() => navigate("/admin/users")}
                    className="p-2 hover:bg-white rounded-lg transition-colors border border-transparent hover:border-gray-200"
                >
                    <IconArrowLeft size={20} className="text-gray-600" />
                </button>
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">User Details</h1>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                        <span>User ID: #{user.id}</span>
                        <span>•</span>
                        <span>Joined {user.joined}</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* LEFT COLUMN - Profile Card */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col items-center text-center">
                        <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center text-4xl mb-4 border-4 border-white shadow-sm">
                            👤
                        </div>
                        <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
                        <p className="text-gray-500">{user.role}</p>

                        <div className={`mt-3 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide border ${getStatusColor(user.status)}`}>
                            {user.status}
                        </div>

                        <div className="w-full border-t border-gray-100 my-6"></div>

                        <div className="w-full space-y-4 text-left">
                            <div className="flex items-center gap-3 text-sm">
                                <IconMail size={18} className="text-gray-400 shrink-0" />
                                <span className="text-gray-700 truncate">{user.email}</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm">
                                <IconPhone size={18} className="text-gray-400 shrink-0" />
                                <span className="text-gray-700">{user.phone}</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm">
                                <IconMapPin size={18} className="text-gray-400 shrink-0" />
                                <span className="text-gray-700">{user.location}</span>
                            </div>
                        </div>

                        <div className="w-full border-t border-gray-100 my-6"></div>

                        <div className="w-full space-y-2">
                            {user.status !== "Suspended" ? (
                                <button
                                    onClick={() => handleStatusChange("Suspended")}
                                    className="w-full py-2 bg-red-50 text-red-600 font-semibold rounded-lg hover:bg-red-100 transition flex items-center justify-center gap-2"
                                >
                                    <IconBan size={18} /> Suspend User
                                </button>
                            ) : (
                                <button
                                    onClick={() => handleStatusChange("Active")}
                                    className="w-full py-2 bg-green-50 text-green-600 font-semibold rounded-lg hover:bg-green-100 transition flex items-center justify-center gap-2"
                                >
                                    <IconCheck size={18} /> Reactivate User
                                </button>
                            )}
                            <button
                                onClick={handleDelete}
                                className="w-full py-2 text-gray-500 hover:text-red-600 font-medium transition flex items-center justify-center gap-2"
                            >
                                <IconTrash size={18} /> Delete Account
                            </button>
                        </div>
                    </div>
                </div>

                {/* RIGHT COLUMN - Detailed Info */}
                <div className="lg:col-span-2 space-y-6">

                    {/* TABS */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="flex border-b border-gray-200">
                            <button
                                onClick={() => setActiveTab("overview")}
                                className={`flex-1 py-4 text-sm font-medium border-b-2 transition-colors ${activeTab === "overview" ? "border-blue-600 text-blue-600 bg-blue-50/50" : "border-transparent text-gray-500 hover:bg-gray-50"}`}
                            >
                                Overview
                            </button>
                            <button
                                onClick={() => setActiveTab("activity")}
                                className={`flex-1 py-4 text-sm font-medium border-b-2 transition-colors ${activeTab === "activity" ? "border-blue-600 text-blue-600 bg-blue-50/50" : "border-transparent text-gray-500 hover:bg-gray-50"}`}
                            >
                                Activity & Applications
                            </button>
                        </div>

                        <div className="p-6">
                            {activeTab === "overview" && (
                                <div className="space-y-6 animate-in fade-in">
                                    <section>
                                        <h3 className="font-bold text-gray-900 mb-3 text-lg">Bio</h3>
                                        <p className="text-gray-600 leading-relaxed">{user.bio}</p>
                                    </section>

                                    <div className="border-t border-gray-100"></div>

                                    <section>
                                        <h3 className="font-bold text-gray-900 mb-3 text-lg">Skills</h3>
                                        <div className="flex flex-wrap gap-2">
                                            {user.skills && user.skills.length > 0 ? (
                                                user.skills.map(skill => (
                                                    <span key={skill} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                                                        {skill}
                                                    </span>
                                                ))
                                            ) : (
                                                <p className="text-gray-400 text-sm italic">No skills listed</p>
                                            )}
                                        </div>
                                    </section>

                                    <div className="border-t border-gray-100"></div>

                                    <section>
                                        <h3 className="font-bold text-gray-900 mb-3 text-lg">Experience</h3>
                                        <p className="text-gray-600 leading-relaxed">{user.experience || "No experience provided."}</p>
                                    </section>
                                </div>
                            )}

                            {activeTab === "activity" && (
                                <div className="space-y-6 animate-in fade-in">
                                    <h3 className="font-bold text-gray-900 mb-3 text-lg">Recent Applications</h3>
                                    <div className="space-y-3">
                                        {user.applications.map(app => (
                                            <div key={app.id} className="flex items-center justify-between p-4 border border-gray-100 rounded-lg hover:bg-gray-50 transition">
                                                <div className="flex items-center gap-3">
                                                    <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                                                        <IconBriefcase size={20} />
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-gray-900 text-sm">{app.job}</p>
                                                        <p className="text-xs text-gray-500">{app.company} • {app.date}</p>
                                                    </div>
                                                </div>
                                                <span className="px-2.5 py-1 bg-gray-100 text-gray-600 rounded-md text-xs font-bold uppercase">
                                                    {app.status}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
