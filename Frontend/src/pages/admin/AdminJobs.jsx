import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
    IconSearch, IconBriefcase, IconMapPin, IconClock, IconDotsVertical, IconLoader2
} from "@tabler/icons-react";

const API_BASE = "http://localhost:4000";

const TYPE_COLORS = {
    "Remote": "bg-blue-50 text-blue-700 border-blue-200",
    "Full Time": "bg-green-50 text-green-700 border-green-200",
    "full-time": "bg-green-50 text-green-700 border-green-200",
    "Part Time": "bg-yellow-50 text-yellow-700 border-yellow-200",
    "part-time": "bg-yellow-50 text-yellow-700 border-yellow-200",
    "Contract": "bg-purple-50 text-purple-700 border-purple-200",
    "Internship": "bg-orange-50 text-orange-700 border-orange-200",
};

export default function AdminJobs() {
    const navigate = useNavigate();
    const [jobs, setJobs] = useState([]);z
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchInput, setSearchInput] = useState("");
    const [search, setSearch] = useState("");

    const fetchJobs = useCallback(async (q = "") => {
        setLoading(true);
        setError(null);
        try {
            const res = await fetch(`${API_BASE}/api/admin/jobs?search=${encodeURIComponent(q)}`);
            if (!res.ok) throw new Error("Failed to fetch jobs");
            const data = await res.json();
            setJobs(data.jobs);
        } catch (err) {
            console.error(err);
            setError("Could not load jobs. Is the backend running?");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => { fetchJobs(search); }, [search, fetchJobs]);

    const handleSearch = (e) => {
        e.preventDefault();
        setSearch(searchInput.trim());
    };

    const typeStyle = (type) =>
        TYPE_COLORS[type] ?? "bg-gray-100 text-gray-600 border-gray-200";

    return (
        <div className="space-y-6">

            {/* TOOLBAR */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                <form onSubmit={handleSearch} className="relative w-full md:w-96">
                    <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search by title, company or location..."
                        value={searchInput}
                        onChange={(e) => setSearchInput(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                    />
                </form>
                <span className="text-sm text-gray-500 w-full md:w-auto text-right">
                    {loading ? "Loading…" : `${jobs.length} job${jobs.length !== 1 ? "s" : ""}`}
                </span>
            </div>

            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-5 py-3 rounded-xl">{error}</div>
            )}

            {/* JOBS LIST */}
            <div className="space-y-4">
                {loading
                    ? Array(4).fill(0).map((_, i) => (
                        <div key={i} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm animate-pulse">
                            <div className="flex flex-col md:flex-row justify-between gap-4">
                                <div className="flex-1 space-y-3">
                                    <div className="flex items-center gap-3">
                                        <div className="h-5 bg-gray-100 rounded w-48" />
                                        <div className="h-5 bg-gray-100 rounded-full w-16" />
                                    </div>
                                    <div className="h-4 bg-gray-100 rounded w-32" />
                                    <div className="flex gap-4">
                                        <div className="h-4 bg-gray-100 rounded w-20" />
                                        <div className="h-4 bg-gray-100 rounded w-28" />
                                    </div>
                                </div>
                                <div className="flex items-center gap-6">
                                    <div className="h-10 bg-gray-100 rounded w-16" />
                                    <div className="h-8 bg-gray-100 rounded w-8" />
                                </div>
                            </div>
                        </div>
                    ))
                    : jobs.length === 0
                        ? (
                            <div className="bg-white rounded-xl border border-gray-200 py-20 text-center shadow-sm">
                                <IconBriefcase className="mx-auto text-gray-300 mb-3" size={40} />
                                <p className="text-sm text-gray-400">
                                    {search ? `No jobs found for "${search}"` : "No jobs posted yet"}
                                </p>
                            </div>
                        )
                        : jobs.map((job) => (
                            <div
                                key={job.id}
                                onClick={() => navigate(`/admin/jobs/${job.id}`)}
                                className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row justify-between items-start md:items-center gap-6 cursor-pointer group"
                            >
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-3 mb-1.5 flex-wrap">
                                        <h3 className="text-base font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                                            {job.title}
                                        </h3>
                                        <span className={`px-2 py-0.5 rounded text-xs font-semibold uppercase tracking-wide border shrink-0 ${typeStyle(job.type)}`}>
                                            {job.type}
                                        </span>
                                        <span className={`px-2 py-0.5 rounded text-xs font-semibold uppercase tracking-wide border shrink-0 ${job.status === "Active" ? "bg-green-50 text-green-700 border-green-200" :
                                                job.status === "Reported" ? "bg-red-50 text-red-700 border-red-200" :
                                                    "bg-gray-50 text-gray-700 border-gray-200"
                                            }`}>
                                            {job.status}
                                        </span>
                                    </div>
                                    <div className="text-sm font-medium text-blue-600 mb-2">{job.company}</div>
                                    <div className="flex items-center gap-4 text-sm text-gray-500 flex-wrap">
                                        {job.location && job.location !== "N/A" && (
                                            <span className="flex items-center gap-1.5">
                                                <IconMapPin size={14} /> {job.location}
                                            </span>
                                        )}
                                        <span className="flex items-center gap-1.5">
                                            <IconClock size={14} /> {job.posted}
                                        </span>
                                        <span className="text-xs text-gray-400">{job.postedDate}</span>
                                    </div>
                                </div>

                                <div className="flex items-center gap-8 w-full md:w-auto justify-between md:justify-end shrink-0">
                                    <div className="text-center px-3">
                                        <span className="block text-xl font-bold text-gray-900">{job.applicants}</span>
                                        <span className="text-xs text-gray-500 font-medium uppercase">Applicants</span>
                                    </div>
                                    <button
                                        className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                        onClick={(e) => { e.stopPropagation(); navigate(`/admin/jobs/${job.id}`); }}
                                    >
                                        <IconDotsVertical size={20} />
                                    </button>
                                </div>
                            </div>
                        ))
                }
            </div>

        </div>
    );
}
