import { useState, useEffect } from "react";
import { IconPlus, IconList, IconUsers, IconSettings, IconPencil, IconEye, IconTrash, IconMessage } from "@tabler/icons-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/context/ToastContext";

export default function ManageJobs() {
    const navigate = useNavigate();
    const toast = useToast();

    const loggedUser = localStorage.getItem("user");
    const userSession = loggedUser ? JSON.parse(loggedUser) : null;

    const [jobs, setJobs] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const loggedUser = localStorage.getItem("user");
                if (loggedUser) {
                    const user = JSON.parse(loggedUser);
                    if (user && user.id) {
                        const res = await fetch(`http://localhost:4000/api/jobs/company/${user.id}`);
                        if (res.ok) {
                            const data = await res.json();
                            setJobs(data);
                        }
                    }
                }
            } catch (err) {
                console.error("Failed to fetch manage jobs:", err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchJobs();
    }, []);

    const handleDelete = async (jobId) => {
        if (!window.confirm("Are you sure you want to delete this job posting? This action cannot be undone and will permanently remove all associated applications.")) {
            return;
        }

        try {
            const res = await fetch(`http://localhost:4000/api/jobs/${jobId}`, {
                method: "DELETE"
            });

            if (res.ok) {
                toast.success("Job deleted successfully");
                setJobs(jobs.filter(job => job.id !== jobId));
            } else {
                toast.error("Failed to delete job");
            }
        } catch (err) {
            console.error("Error deleting job:", err);
            toast.error("An error occurred while deleting the job.");
        }
    };

    const sidebarItems = [
        { icon: <IconPlus size={20} />, label: "Post a Job", path: "/post-job", active: false },
        { icon: <IconList size={20} />, label: "Manage Jobs", path: "/manage-jobs", active: true },
        { icon: <IconUsers size={20} />, label: "Applicants", path: "/applicants", active: false },
        { icon: <IconMessage size={20} />, label: "Messages", path: "/messages", active: false },
        { icon: <IconSettings size={20} />, label: "Settings", path: "/settings", active: false },
    ]

    return (
        <div className="min-h-screen bg-[#F0F2F5] flex font-sans">

            {/* 🔹 SIDEBAR */}
            <aside className="w-80 bg-white border-r border-[#E5E7EB] px-6 py-8 hidden md:block sticky top-0 h-screen overflow-y-auto">
                <div className="flex items-center justify-center lg:justify-start lg:px-8 mb-12">
                    <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-200">
                        {userSession?.name?.charAt(0) || "C"}
                    </div>
                    <h1 className="hidden lg:block ml-4 text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 tracking-tight">{userSession?.name || "Company Dashboard"}</h1>
                </div>

                <nav className="space-y-2">
                    {sidebarItems.map((item, index) => (
                        <button
                            key={index}
                            onClick={() => navigate(item.path)}
                            className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl text-[15px] font-medium transition-all duration-200 group
                ${item.active
                                    ? "bg-[#EFF6FF] text-[#2563EB]"
                                    : "text-[#4B5563] hover:bg-[#F3F4F6] hover:text-[#1F2937]"
                                }`}
                        >
                            <span className={item.active ? "text-[#2563EB]" : "text-[#9CA3AF] group-hover:text-[#1F2937]"}>
                                {item.icon}
                            </span>
                            {item.label}
                        </button>
                    ))}
                </nav>
            </aside>

            {/* 🔹 MAIN CONTENT */}
            <main className="flex-1 max-w-5xl mx-auto px-8 py-10">

                <header className="mb-8 flex justify-between items-end">
                    <div>
                        <h1 className="text-3xl font-bold text-[#111827] tracking-tight">Manage Jobs</h1>
                        <p className="text-[#6B7280] mt-2">View and manage your job listings.</p>
                    </div>
                    <button
                        onClick={() => navigate("/post-job")}
                        className="px-5 py-2.5 bg-[#2563EB] text-white font-medium rounded-lg shadow-sm hover:bg-[#1D4ED8] transition-colors flex items-center gap-2"
                    >
                        <IconPlus size={18} /> Post New Job
                    </button>
                </header>

                <div className="grid gap-6">
                    {isLoading ? (
                        <div className="text-center py-12 text-gray-500">Loading jobs...</div>
                    ) : jobs.length === 0 ? (
                        <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-dashed border-gray-300">
                            <h3 className="text-lg font-medium text-gray-900 mb-2">No jobs posted yet</h3>
                            <p className="text-gray-500 mb-4">Post a job to start finding great candidates.</p>
                            <button
                                onClick={() => navigate("/post-job")}
                                className="px-5 py-2.5 bg-[#2563EB] text-white font-medium rounded-lg shadow-sm hover:bg-blue-700 transition"
                            >
                                <IconPlus size={18} className="inline mr-2" /> Post a Job
                            </button>
                        </div>
                    ) : (
                        jobs.map((job) => (
                            <div key={job.id} className="bg-white rounded-xl shadow-sm border border-[#E5E7EB] p-6 flex flex-col md:flex-row justify-between items-center gap-6">

                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-2">
                                        <h3 className="text-lg font-bold text-[#111827]">{job.title}</h3>
                                        <span className={`px-2 py-0.5 rounded text-xs font-semibold uppercase tracking-wide bg-green-50 text-green-700 border border-green-200`}>
                                            Active
                                        </span>
                                    </div>
                                    <div className="text-sm text-[#6B7280] flex items-center gap-4">
                                        <span>{job.type}</span>
                                        <span>•</span>
                                        <span>Posted {new Date(job.createdAt).toLocaleDateString()}</span>
                                    </div>
                                </div>

                                <div className="flex items-center gap-6">
                                    <div className="text-center px-4 border-r border-[#E5E7EB]">
                                        <span className="block text-xl font-bold text-[#111827]">
                                            {job._count?.applications || 0}
                                        </span>
                                        <span className="text-xs text-[#6B7280] font-medium uppercase">Applicants</span>
                                    </div>

                                    <div className="flex gap-2">
                                        {/* <button className="p-2 text-[#4B5563] hover:text-[#2563EB] hover:bg-blue-50 rounded-lg transition-colors" title="Edit">
                                            <IconPencil size={20} />
                                        </button> */}
                                        <button
                                            onClick={() => navigate(`/applicants/${job.id}`)}
                                            className="p-2 text-[#4B5563] hover:text-[#2563EB] hover:bg-blue-50 rounded-lg transition-colors"
                                            title="View Applicants"
                                        >
                                            <IconUsers size={20} />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(job.id)}
                                            className="p-2 text-[#4B5563] hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                            title="Delete"
                                        >
                                            <IconTrash size={20} />
                                        </button>
                                    </div>
                                </div>

                            </div>
                        ))
                    )}
                </div>
            </main>
        </div>
    );
}
