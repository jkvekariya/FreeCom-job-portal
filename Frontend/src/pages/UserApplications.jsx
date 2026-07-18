import { useState, useEffect } from "react";
import { IconSearch, IconFilter, IconCalendar, IconBuilding, IconMapPin, IconVideo, IconX } from "@tabler/icons-react";
import { useNavigate } from "react-router-dom";

export default function UserApplications() {
    const navigate = useNavigate();
    const [filterStatus, setFilterStatus] = useState("All");
    const [selectedInterview, setSelectedInterview] = useState(null);

    const [applications, setApplications] = useState([]);
    const [loadingApps, setLoadingApps] = useState(true);

    useEffect(() => {
        const fetchApps = async () => {
            setLoadingApps(true);
            try {
                const loggedUser = localStorage.getItem("user");
                if (loggedUser) {
                    const u = JSON.parse(loggedUser);
                    if (u && u.id) {
                        const res = await fetch(`http://localhost:4000/api/applications/user/${u.id}`);
                        if (res.ok) {
                            const data = await res.json();
                            setApplications(data);
                        }
                    }
                }
            } catch (error) {
                console.error("Failed to fetch applications:", error);
            } finally {
                setLoadingApps(false);
            }
        };
        fetchApps();
    }, []);

    const getStatusColor = (status) => {
        switch (status) {
            case "Pending": return "bg-yellow-50 text-yellow-700 border-yellow-200";
            case "Approved": return "bg-blue-50 text-blue-700 border-blue-200";
            case "Interview": return "bg-purple-50 text-purple-700 border-purple-200";
            case "Hired": return "bg-green-50 text-green-700 border-green-200";
            case "Rejected": return "bg-red-50 text-red-700 border-red-200";
            default: return "bg-gray-50 text-gray-700 border-gray-200";
        }
    };

    const filteredApps = filterStatus === "All"
        ? applications
        : applications.filter(app => app.status === filterStatus);

    return (
        <div className="min-h-screen bg-[#F8F9FA] py-10 px-6 font-sans relative">
            <div className="max-w-5xl mx-auto">

                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">My Applications</h1>
                        <p className="text-gray-500 mt-2">Track the status of your job applications.</p>
                    </div>
                </div>

                {/* Filters */}
                <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                    {["All", "Pending", "Approved", "Interview", "Hired", "Rejected"].map(status => (
                        <button
                            key={status}
                            onClick={() => setFilterStatus(status)}
                            className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors whitespace-nowrap
                                ${filterStatus === status
                                    ? "bg-blue-600 text-white border-blue-600"
                                    : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"}`}
                        >
                            {status}
                        </button>
                    ))}
                </div>

                {/* Applications List */}
                <div className="space-y-4">
                    {loadingApps ? (
                        <div className="flex justify-center py-20">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1A75E8]"></div>
                        </div>
                    ) : (
                        <>
                            {filteredApps.map((app) => (
                                <div key={app.id} className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row gap-6 items-center">

                                    {/* Company Logo */}
                                    <div className="w-16 h-16 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center text-2xl flex-shrink-0">
                                        🏢
                                    </div>

                                    {/* Job Info */}
                                    <div className="flex-1 w-full text-center md:text-left">
                                        <h3 className="text-lg font-bold text-gray-900">{app.job.title}</h3>
                                        <div className="text-sm text-gray-500 mt-1 flex flex-col md:flex-row items-center md:items-start gap-2 md:gap-4">
                                            <span className="flex items-center gap-1"><IconBuilding size={16} /> {app.job.company.companyName}</span>
                                            <span className="flex items-center gap-1"><IconMapPin size={16} /> {app.job.location || app.job.company.location || 'Remote'}</span>
                                            <span className="flex items-center gap-1"><IconCalendar size={16} /> Applied: {new Date(app.createdAt).toLocaleDateString()}</span>
                                        </div>
                                    </div>

                                    {/* Status & Action */}
                                    <div className="flex flex-col items-center md:items-end w-full md:w-1/3 text-right">
                                        <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide border ${getStatusColor(app.status)} mb-2 block w-max ml-auto`}>
                                            {app.status}
                                        </span>
                                        {app.status === "Interview" && app.interviewDate && (
                                            <div className="bg-purple-50 border border-purple-100 rounded-lg p-3 text-left w-full mt-2 shadow-sm">
                                                <p className="text-xs font-bold text-purple-900 mb-1 flex items-center gap-1"><IconCalendar size={14} className="text-purple-600" /> Interview Scheduled</p>
                                                <p className="text-xs text-purple-800"><strong>Date:</strong> {app.interviewDate}</p>
                                                <p className="text-xs text-purple-800"><strong>Time:</strong> {app.interviewTime}</p>
                                                {app.interviewLink && (
                                                    <a href={app.interviewLink.startsWith('http') ? app.interviewLink : `https://${app.interviewLink}`} target="_blank" rel="noopener noreferrer" className="text-xs text-purple-600 hover:text-purple-800 font-semibold underline block mt-1 break-all">
                                                        Join Meeting
                                                    </a>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </>
                    )}

                    {!loadingApps && filteredApps.length === 0 && (
                        <div className="text-center py-20 bg-white rounded-xl border border-gray-200 border-dashed">
                            <p className="text-gray-500">No applications found.</p>
                        </div>
                    )}
                </div>

            </div>

            {/* INTERVIEW DETAILS MODAL */}
            {selectedInterview && (
                <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedInterview(null)}></div>
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-md relative z-10 overflow-hidden animate-in fade-in zoom-in-95 duration-200">

                        <div className="bg-purple-600 p-6 text-white text-center">
                            <h3 className="text-xl font-bold">Interview Scheduled!</h3>
                            <p className="text-purple-100 text-sm mt-1">Good luck, you're one step closer!</p>
                        </div>

                        <button
                            onClick={() => setSelectedInterview(null)}
                            className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/30 text-white rounded-full transition-colors"
                        >
                            <IconX size={20} />
                        </button>

                        <div className="p-6 space-y-6">
                            <div className="text-center">
                                <h4 className="font-bold text-gray-900 text-lg">{selectedInterview.jobTitle}</h4>
                                <p className="text-gray-500">{selectedInterview.company}</p>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                                    <div className="p-2 bg-purple-100 text-purple-600 rounded-lg">
                                        <IconCalendar size={24} />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500 font-bold uppercase">Date & Time</p>
                                        <p className="text-gray-900 font-medium">{selectedInterview.interviewDetails.date} • {selectedInterview.interviewDetails.time}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                                    <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                                        <IconVideo size={24} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-xs text-gray-500 font-bold uppercase">Meeting Link</p>
                                        {selectedInterview.interviewDetails.link.includes('/interview/') ? (
                                            <button
                                                onClick={() => navigate(selectedInterview.interviewDetails.link)}
                                                className="mt-1 w-full py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-bold flex items-center justify-center gap-2 animate-pulse transition-colors"
                                            >
                                                <IconVideo size={18} /> Join Live Interview
                                            </button>
                                        ) : (
                                            <a href={selectedInterview.interviewDetails.link} target="_blank" rel="noopener noreferrer" className="text-blue-600 font-medium hover:underline truncate block">
                                                {selectedInterview.interviewDetails.link}
                                            </a>
                                        )}
                                    </div>
                                </div>

                                <div className="text-center pt-2">
                                    <p className="text-sm text-gray-500">Interviewer: <span className="font-medium text-gray-900">{selectedInterview.interviewDetails.interviewer}</span></p>
                                </div>
                            </div>

                            <div className="pt-2">
                                <button
                                    onClick={() => setSelectedInterview(null)}
                                    className="w-full py-3 bg-gray-100 text-gray-700 font-medium rounded-xl hover:bg-gray-200 transition-colors"
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
