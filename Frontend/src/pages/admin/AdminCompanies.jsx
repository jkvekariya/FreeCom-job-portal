import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { IconSearch, IconMapPin, IconBuilding, IconBriefcase } from "@tabler/icons-react";

const API_BASE = "http://localhost:4000";

export default function AdminCompanies() {
    const navigate = useNavigate();
    const [companies, setCompanies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchInput, setSearchInput] = useState("");

    const fetchCompanies = useCallback(async (q = "") => {
        setLoading(true);
        setError(null);
        try {
            const res = await fetch(`${API_BASE}/api/admin/companies?search=${encodeURIComponent(q)}`);
            if (!res.ok) throw new Error("Failed to fetch companies");
            const data = await res.json();
            setCompanies(data.companies);
        } catch (err) {
            console.error(err);
            setError("Could not load companies. Is the backend running?");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            fetchCompanies(searchInput.trim());
        }, 300);

        return () => clearTimeout(delayDebounceFn);
    }, [searchInput, fetchCompanies]);

    const handleSearch = (e) => {
        e.preventDefault();
    };

    const statusStyle = (status) => {
        switch (status) {
            case "Verified": return "bg-green-50 text-green-700 border-green-200";
            case "Pending": return "bg-yellow-50 text-yellow-700 border-yellow-200";
            case "Suspended": return "bg-red-50 text-red-700 border-red-200";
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
                        placeholder="Search by name, industry or location..."
                        value={searchInput}
                        onChange={(e) => setSearchInput(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                    />
                </form>
                <span className="text-sm text-gray-500 w-full md:w-auto text-right">
                    {loading ? "Loading…" : `${companies.length} compan${companies.length !== 1 ? "ies" : "y"}`}
                </span>
            </div>

            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-5 py-3 rounded-xl">{error}</div>
            )}

            {/* COMPANIES GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {loading
                    ? Array(6).fill(0).map((_, i) => (
                        <div key={i} className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 animate-pulse">
                            <div className="flex justify-between items-start mb-4">
                                <div className="w-12 h-12 rounded-lg bg-gray-100" />
                                <div className="h-6 bg-gray-100 rounded-full w-20" />
                            </div>
                            <div className="h-5 bg-gray-100 rounded w-3/4 mb-2" />
                            <div className="h-4 bg-gray-100 rounded w-1/2 mb-4" />
                            <div className="h-4 bg-gray-100 rounded w-2/3 mb-6" />
                            <div className="h-px bg-gray-100 mb-4" />
                            <div className="flex justify-between">
                                <div className="h-4 bg-gray-100 rounded w-24" />
                                <div className="h-4 bg-gray-100 rounded w-16" />
                            </div>
                        </div>
                    ))
                    : companies.length === 0
                        ? (
                            <div className="col-span-full py-20 text-center">
                                <IconBuilding className="mx-auto text-gray-300 mb-3" size={40} />
                                <p className="text-sm text-gray-400">
                                    {search ? `No companies found for "${search}"` : "No companies registered yet"}
                                </p>
                            </div>
                        )
                        : companies.map((company) => (
                            <div key={company.id} className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 hover:shadow-md transition-shadow">

                                <div className="flex justify-between items-start mb-4">
                                    <div className="w-12 h-12 rounded-lg bg-purple-50 flex items-center justify-center text-xl font-bold text-purple-600">
                                        {company.name?.[0]?.toUpperCase() || "?"}
                                    </div>
                                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wide border ${statusStyle(company.status)}`}>
                                        {company.status}
                                    </span>
                                </div>

                                <h3 className="text-base font-bold text-gray-900 mb-0.5 leading-tight">{company.name}</h3>
                                <p className="text-sm text-gray-500 mb-3">{company.industry}</p>

                                <div className="flex items-center gap-1.5 text-sm text-gray-500 mb-1">
                                    <IconMapPin size={14} className="text-gray-400 shrink-0" />
                                    <span className="truncate">{company.location}</span>
                                </div>
                                {company.email && (
                                    <div className="text-xs text-gray-400 truncate mb-4">{company.email}</div>
                                )}

                                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                                    <div className="flex items-center gap-1.5 text-sm font-medium text-gray-900">
                                        <IconBriefcase size={15} className="text-gray-400" />
                                        {company.jobs} <span className="text-gray-500 font-normal">Active Job{company.jobs !== 1 ? "s" : ""}</span>
                                    </div>
                                    <button
                                        onClick={() => navigate(`/admin/companies/${company.id}`)}
                                        className="text-sm text-blue-600 font-medium hover:underline"
                                    >
                                        Manage
                                    </button>
                                </div>
                            </div>
                        ))
                }
            </div>

        </div>
    );
}
