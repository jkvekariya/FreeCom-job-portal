import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { IconArrowLeft, IconMapPin, IconWorld, IconMail, IconPhone, IconBriefcase, IconCheck, IconX, IconClock } from "@tabler/icons-react";

export default function AdminCompanyDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [company, setCompany] = useState(null);
    const [jobs, setJobs] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch Real Data
    useEffect(() => {
        const fetchDetails = async () => {
            setLoading(true);
            setError(null);
            try {
                const res = await fetch(`http://localhost:4000/api/admin/companies/${id}`);
                if (!res.ok) throw new Error("Failed to load company details");
                const data = await res.json();
                setCompany(data.company);
                setJobs(data.jobs);
            } catch (err) {
                console.error(err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchDetails();
    }, [id]);

    if (loading) return (
        <div className="flex flex-col items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
            <p className="text-gray-500 font-medium">Loading details...</p>
        </div>
    );

    if (error) return (
        <div className="max-w-xl mx-auto py-20 text-center">
            <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <IconX size={32} />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Error Loading Data</h2>
            <p className="text-gray-500 mb-6">{error}</p>
            <button
                onClick={() => navigate("/admin/companies")}
                className="px-6 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors"
            >
                Back to Companies
            </button>
        </div>
    );

    if (!company) return null;

    return (
        <div className="max-w-6xl mx-auto space-y-6">

            {/* Header / Back */}
            <button
                onClick={() => navigate("/admin/companies")}
                className="flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors"
            >
                <IconArrowLeft size={20} /> Back to Companies
            </button>

            {/* Company Header Card */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="h-32 bg-gradient-to-r from-blue-500 to-blue-600"></div>
                <div className="px-8 pb-8">
                    <div className="relative flex justify-between items-end -mt-12 mb-6">
                        <div className="flex items-end gap-6">
                            <div className="w-24 h-24 rounded-xl bg-white p-1 shadow-md">
                                <div className="w-full h-full bg-gray-100 rounded-lg flex items-center justify-center text-4xl overflow-hidden font-bold text-blue-600">
                                    {company.logo ? (
                                        <img src={`http://localhost:4000${company.logo}`} alt={company.name} className="w-full h-full object-contain" />
                                    ) : (
                                        company.name?.[0] || '?'
                                    )}
                                </div>
                            </div>
                            <div className="mb-1">
                                <h1 className="text-3xl font-bold text-gray-900">{company.name}</h1>
                                <p className="text-gray-500">{company.industry} • {company.location}</p>
                            </div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-sm font-bold uppercase tracking-wide border mb-4
                            ${company.status === "Verified" ? "bg-green-50 text-green-700 border-green-200" :
                                company.status === "Pending" ? "bg-yellow-50 text-yellow-700 border-yellow-200" :
                                    "bg-red-50 text-red-700 border-red-200"}`}>
                            {company.status}
                        </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Left Column: About & Contact */}
                        <div className="md:col-span-2 space-y-8">
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 mb-3">About Company</h3>
                                <p className="text-gray-600 leading-relaxed">
                                    {company.about}
                                </p>
                            </div>

                            <div>
                                <h3 className="text-lg font-bold text-gray-900 mb-4">Posted Jobs ({jobs.length})</h3>
                                <div className="space-y-4">
                                    {jobs.map(job => (
                                        <div key={job.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200 hover:border-blue-300 transition-colors">
                                            <div>
                                                <h4 className="font-bold text-gray-900">{job.title}</h4>
                                                <div className="flex items-center gap-3 text-sm text-gray-500 mt-1">
                                                    <span className="flex items-center gap-1"><IconBriefcase size={14} /> {job.type}</span>
                                                    <span className="flex items-center gap-1"><IconMapPin size={14} /> {job.location}</span>
                                                    <span className="flex items-center gap-1"><IconClock size={14} /> {job.posted}</span>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <div className="text-right">
                                                    <div className="text-lg font-bold text-gray-900">{job.applicants}</div>
                                                    <div className="text-xs text-gray-500 uppercase font-medium">Applicants</div>
                                                </div>
                                                <span className={`px-2 py-1 rounded text-xs font-medium border
                                                    ${job.status === 'Active' ? 'bg-green-100 text-green-700 border-green-200' : 'bg-gray-100 text-gray-600 border-gray-200'}`}>
                                                    {job.status}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Details Sidebar */}
                        <div className="space-y-6">
                            <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                                <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-4">Details</h3>
                                <ul className="space-y-4">
                                    <li className="flex items-center gap-3 text-gray-600">
                                        <IconWorld size={20} className="text-gray-400" />
                                        <a href={company.website} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline truncate">
                                            {company.website}
                                        </a>
                                    </li>
                                    <li className="flex items-center gap-3 text-gray-600">
                                        <IconMail size={20} className="text-gray-400" />
                                        <span className="truncate">{company.email}</span>
                                    </li>
                                    <li className="flex items-center gap-3 text-gray-600">
                                        <IconPhone size={20} className="text-gray-400" />
                                        <span>{company.phone}</span>
                                    </li>
                                    <li className="border-t border-gray-200 my-4"></li>
                                    <li className="flex justify-between text-sm">
                                        <span className="text-gray-500">Founded</span>
                                        <span className="font-medium text-gray-900">{company.founded}</span>
                                    </li>
                                    <li className="flex justify-between text-sm">
                                        <span className="text-gray-500">Size</span>
                                        <span className="font-medium text-gray-900">{company.size}</span>
                                    </li>
                                </ul>
                            </div>

                            {/* Actions */}
                            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                                <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-4">Actions</h3>
                                <div className="space-y-3">
                                    {company.status !== "Verified" && (
                                        <button
                                            onClick={() => setCompany({ ...company, status: "Verified" })}
                                            className="w-full py-2 px-4 bg-green-50 text-green-600 font-medium rounded-lg hover:bg-green-100 transition-colors flex items-center justify-center gap-2"
                                        >
                                            <IconCheck size={18} /> Verify Company
                                        </button>
                                    )}

                                    {company.status !== "Suspended" && (
                                        <button
                                            onClick={() => setCompany({ ...company, status: "Suspended" })}
                                            className="w-full py-2 px-4 bg-red-50 text-red-600 font-medium rounded-lg hover:bg-red-100 transition-colors flex items-center justify-center gap-2"
                                        >
                                            <IconX size={18} /> Suspend Company
                                        </button>
                                    )}

                                    <button className="w-full py-2 px-4 bg-blue-50 text-blue-600 font-medium rounded-lg hover:bg-blue-100 transition-colors flex items-center justify-center gap-2">
                                        <IconMail size={18} /> Contact Admin
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
