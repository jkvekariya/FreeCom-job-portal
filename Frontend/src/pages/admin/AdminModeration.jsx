import { useState } from "react";
import { IconFlag, IconCheck, IconTrash, IconBan, IconAlertTriangle, IconMessage } from "@tabler/icons-react";
import { useToast } from "@/context/ToastContext";

export default function AdminModeration() {
    const toast = useToast();
    const [reports, setReports] = useState([
        {
            id: 1,
            type: "Post",
            content: "We should just raid the competitor's discord server and spam them...",
            author: "TrollUser99",
            reportedBy: "Sarah J.",
            reason: "Harassment / Brigading",
            time: "2 hours ago",
            status: "Pending"
        },
        {
            id: 2,
            type: "Comment",
            content: "Buy crypto now! 1000x returns guaranteed! Link in bio.",
            author: "CryptoBot",
            reportedBy: "Mike T.",
            reason: "Spam",
            time: "5 hours ago",
            status: "Pending"
        },
        {
            id: 3,
            type: "Post",
            content: "This company assumes everyone works 80 hours. It's slavery.",
            author: "BurnedOutDev",
            reportedBy: "HRManager",
            reason: "Misinformation",
            time: "1 day ago",
            status: "Pending"
        }
    ]);

    const handleAction = (id, action) => {
        // In a real app, this would call an API
        setReports(reports.filter(r => r.id !== id));

        if (action === "keep") {
            toast.success("Report dismissed. Content kept.");
        } else if (action === "delete") {
            toast.error("Content deleted.");
        } else if (action === "ban") {
            toast.error("User banned and content removed.");
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900">Content Moderation</h1>
                <div className="flex items-center gap-2 px-3 py-1 bg-red-50 text-red-700 rounded-full text-sm font-medium border border-red-100">
                    <IconFlag size={16} /> {reports.length} Pending Reports
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                {reports.length > 0 ? (
                    <div className="divide-y divide-gray-100">
                        {reports.map((report) => (
                            <div key={report.id} className="p-6 hover:bg-gray-50 transition-colors">
                                <div className="flex items-start gap-4">
                                    <div className="p-3 bg-red-100 text-red-600 rounded-lg flex-shrink-0">
                                        <IconAlertTriangle size={24} />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start mb-2">
                                            <div>
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span className={`px-2 py-0.5 rounded textxs font-bold uppercase tracking-wide text-[10px] ${report.type === 'Post' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
                                                        {report.type}
                                                    </span>
                                                    <span className="text-sm font-bold text-gray-900">{report.author}</span>
                                                    <span className="text-sm text-gray-400">• {report.time}</span>
                                                </div>
                                                <p className="text-gray-600 text-[15px] italic border-l-2 border-gray-200 pl-3 py-1 mb-2">
                                                    "{report.content}"
                                                </p>
                                                <div className="flex items-center gap-2 text-xs text-red-600 font-medium">
                                                    <IconFlag size={14} /> Reported for: {report.reason}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <button
                                            onClick={() => handleAction(report.id, 'keep')}
                                            className="px-3 py-1.5 flex items-center gap-2 text-sm font-medium text-gray-600 hover:bg-gray-200 rounded-lg transition-colors border border-gray-200 bg-white"
                                            title="Dismiss Report"
                                        >
                                            <IconCheck size={16} /> Ignore
                                        </button>
                                        <button
                                            onClick={() => handleAction(report.id, 'delete')}
                                            className="px-3 py-1.5 flex items-center gap-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-red-200 bg-white"
                                            title="Delete Content"
                                        >
                                            <IconTrash size={16} /> Delete
                                        </button>
                                        <button
                                            onClick={() => handleAction(report.id, 'ban')}
                                            className="px-3 py-1.5 flex items-center gap-2 text-sm font-bold text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors shadow-sm"
                                            title="Ban User"
                                        >
                                            <IconBan size={16} /> Ban User
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="p-12 text-center">
                        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <IconCheck size={32} />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900">All caught up!</h3>
                        <p className="text-gray-500">No pending reports to review.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
