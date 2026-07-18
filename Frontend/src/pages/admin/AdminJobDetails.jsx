import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
    IconArrowLeft,
    IconCurrencyDollar,
    IconMapPin,
    IconCalendar,
    IconClock,
    IconBriefcase,
    IconBuildingSkyscraper,
    IconCheck,
    IconX
} from "@tabler/icons-react";
import { useToast } from "@/context/ToastContext";
const API_BASE = "http://localhost:4000";

export default function AdminJobDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const toast = useToast();

    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchJobDetails = async () => {
            try {
                const response = await fetch(`${API_BASE}/api/jobs/${id}`);
                if (!response.ok) throw new Error("Failed to fetch job details");
                const data = await response.json();
                setJob(data);
            } catch (error) {
                console.error("Error fetching job details:", error);
                toast.error("Failed to load job details");
            } finally {
                setLoading(false);
            }
        };
        fetchJobDetails();
    }, [id, toast]);

    const handleApprove = async () => {
        try {
            const response = await fetch(`${API_BASE}/api/admin/jobs/${id}/status`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status: "Active" })
            });
            if (!response.ok) throw new Error("Failed to approve job");

            setJob({ ...job, status: "Active" });
            toast.success("Job Approved Successfully");
        } catch (error) {
            toast.error("Failed to approve job");
        }
    };

    const handleReject = async () => {
        try {
            const newStatus = job.status === "Reported" ? "Deleted" : "Rejected";
            const response = await fetch(`${API_BASE}/api/admin/jobs/${id}/status`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status: newStatus })
            });
            if (!response.ok) throw new Error("Failed to update status");

            setJob({ ...job, status: newStatus });
            toast.error(newStatus === "Deleted" ? "Job Deleted" : "Job Rejected");
            if (newStatus === "Deleted") navigate("/admin/jobs");
        } catch (error) {
            toast.error("Failed to update job status");
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case "Active": return "bg-green-50 text-green-700 border-green-200";
            case "Review": return "bg-yellow-50 text-yellow-700 border-yellow-200";
            case "Reported": return "bg-red-50 text-red-700 border-red-200";
            case "Rejected": return "bg-red-50 text-red-700 border-red-200";
            case "Deleted": return "bg-gray-100 text-gray-400 border-gray-200";
            default: return "bg-gray-100 text-gray-600 border-gray-200";
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    if (!job) {
        return (
            <div className="p-6 text-center">
                <p className="text-gray-500 font-medium">Job not found or error loading data</p>
                <button onClick={() => navigate("/admin/jobs")} className="mt-4 text-blue-600 font-semibold hover:underline">
                    Back to Jobs List
                </button>
            </div>
        );
    }

    return (
        <div className="p-6">
            {/* Header / Nav */}
            <div className="flex items-center gap-4 mb-8">
                <button
                    onClick={() => navigate("/admin/jobs")}
                    className="p-2 hover:bg-white rounded-lg transition-colors text-gray-500"
                >
                    <IconArrowLeft size={20} />
                </button>
                <div className="flex-1">
                    <h1 className="text-2xl font-bold text-gray-900">Job Details</h1>
                    <p className="text-sm text-gray-500">Review and manage job posting</p>
                </div>
                <div className="flex items-center gap-3">
                    {/* Status Badge */}
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide border ${getStatusColor(job.status)}`}>
                        {job.status}
                    </span>

                    {/* Action Buttons */}
                    {(job.status === "Review" || job.status === "Reported") && (
                        <>
                            <button
                                onClick={handleReject}
                                className="flex items-center gap-2 px-4 py-2 bg-white border border-red-200 text-red-600 rounded-lg hover:bg-red-50 font-medium transition-colors"
                            >
                                <IconX size={18} /> {job.status === "Reported" ? "Delete Job" : "Reject"}
                            </button>
                            <button
                                onClick={handleApprove}
                                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium transition-colors"
                            >
                                <IconCheck size={18} /> {job.status === "Reported" ? "Keep Job" : "Approve"}
                            </button>
                        </>
                    )}
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                {/* Report Alert */}
                {/* {job.status === "Reported" && (
                    <div className="bg-red-50 border-b border-red-100 p-4 flex items-center gap-3 text-red-700 text-sm font-medium">
                        <IconX size={20} />
                        <span>This job has been flagged by users as suspicious or fake. Please review carefully.</span>
                    </div>
                )} */}

                {/* Job Header */}
                <div className="p-8 border-b border-gray-100">
                    <div className="flex items-start gap-6">
                        <div className="w-16 h-16 rounded-xl bg-blue-600 flex items-center justify-center text-white text-2xl font-bold">
                            {job.companyName?.[0] || job.company?.companyName?.[0] || "J"}
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-[#0F1137] mb-2">{job.title}</h2>
                            <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                                <span className="flex items-center gap-1.5"><IconBuildingSkyscraper size={16} /> {job.companyName || job.company?.companyName}</span>
                                <span className="flex items-center gap-1.5"><IconMapPin size={16} /> {job.location || "N/A"}</span>
                                <span className="flex items-center gap-1.5"><IconBriefcase size={16} /> {job.type}</span>
                                <span className="flex items-center gap-1.5"><IconClock size={16} /> {new Date(job.createdAt).toLocaleDateString()}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Content Grid */}
                <div className="grid lg:grid-cols-3 divide-x divide-gray-100">

                    {/* Left: Description */}
                    <div className="lg:col-span-2 p-8 space-y-8">
                        <section>
                            <h3 className="font-bold text-gray-900 mb-3">About the Role</h3>
                            <p className="text-gray-600 leading-relaxed">{job.description}</p>
                        </section>

                        <section>
                            <h3 className="font-bold text-gray-900 mb-3">Skills & Requirements</h3>
                            <div className="flex flex-wrap gap-2">
                                {job.skills ? job.skills.split(",").map((s, i) => (
                                    <span key={i} className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-sm font-medium border border-blue-100 italic">
                                        {s.trim()}
                                    </span>
                                )) : <span className="text-gray-400 italic text-sm">No specific skills listed</span>}
                            </div>
                        </section>

                        <section>
                            <h3 className="font-bold text-gray-900 mb-3">Experience Needed</h3>
                            <p className="text-gray-600 flex items-center gap-2">
                                <IconBriefcase size={18} className="text-gray-400" />
                                {job.experience || "Not specified"}
                            </p>
                        </section>
                    </div>

                    {/* Right: Meta Info */}
                    <div className="p-8 bg-gray-50/50 space-y-6">
                        <div>
                            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Compensation</h4>
                            <div className="flex items-center gap-2 text-gray-900 font-semibold">
                                <IconCurrencyDollar size={20} className="text-gray-400" />
                                {job.salary}
                            </div>
                        </div>

                        <div>
                            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Job Type</h4>
                            <div className="flex items-center gap-2 text-gray-900 font-medium">
                                <IconBriefcase size={20} className="text-gray-400" />
                                {job.type}
                            </div>
                        </div>

                        <div>
                            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Location</h4>
                            <div className="flex items-center gap-2 text-gray-900 font-medium">
                                <IconMapPin size={20} className="text-gray-400" />
                                {job.location}
                            </div>
                        </div>

                        <div>
                            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Date Posted</h4>
                            <div className="flex items-center gap-2 text-gray-900 font-medium">
                                <IconCalendar size={20} className="text-gray-400" />
                                {new Date(job.createdAt).toLocaleDateString()}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
