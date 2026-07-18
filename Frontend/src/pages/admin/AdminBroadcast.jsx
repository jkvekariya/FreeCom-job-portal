import { useState } from "react";
import { IconBroadcast, IconSend, IconUsers, IconBuildingSkyscraper, IconUser } from "@tabler/icons-react";
import { useToast } from "@/context/ToastContext";

export default function AdminBroadcast() {
    const toast = useToast();
    const [audience, setAudience] = useState("all");
    const [type, setType] = useState("info");
    const [subject, setSubject] = useState("");
    const [message, setMessage] = useState("");
    const [isSending, setIsSending] = useState(false);

    const handleSend = (e) => {
        e.preventDefault();
        setIsSending(true);

        // Simulate API call
        setTimeout(() => {
            setIsSending(false);
            toast.success(`Announcement sent to ${getAudienceCount(audience)} users! 🚀`);
            setSubject("");
            setMessage("");
        }, 1500);
    };

    const getAudienceCount = (aud) => {
        switch (aud) {
            case "all": return "2,450";
            case "companies": return "120";
            case "users": return "2,330";
            default: return "0";
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Broadcast Announcement</h1>
                    <p className="text-gray-500 text-sm mt-1">Send a notification to all users or specific segments.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* FORM COLUMN */}
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                        <form onSubmit={handleSend} className="space-y-6">

                            {/* Audience Selection */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Target Audience</label>
                                <div className="grid grid-cols-3 gap-3">
                                    <button
                                        type="button"
                                        onClick={() => setAudience("all")}
                                        className={`flex flex-col items-center justify-center p-3 rounded-lg border transition-all ${audience === "all" ? "bg-blue-50 border-blue-500 text-blue-700" : "border-gray-200 hover:bg-gray-50 text-gray-600"
                                            }`}
                                    >
                                        <IconUsers size={24} className="mb-1" />
                                        <span className="text-xs font-bold">All Users</span>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setAudience("companies")}
                                        className={`flex flex-col items-center justify-center p-3 rounded-lg border transition-all ${audience === "companies" ? "bg-blue-50 border-blue-500 text-blue-700" : "border-gray-200 hover:bg-gray-50 text-gray-600"
                                            }`}
                                    >
                                        <IconBuildingSkyscraper size={24} className="mb-1" />
                                        <span className="text-xs font-bold">Companies</span>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setAudience("users")}
                                        className={`flex flex-col items-center justify-center p-3 rounded-lg border transition-all ${audience === "users" ? "bg-blue-50 border-blue-500 text-blue-700" : "border-gray-200 hover:bg-gray-50 text-gray-600"
                                            }`}
                                    >
                                        <IconUser size={24} className="mb-1" />
                                        <span className="text-xs font-bold">Job Seekers</span>
                                    </button>
                                </div>
                                <div className="text-xs text-gray-500 mt-2 flex items-center gap-1">
                                    <IconUsers size={12} /> This will reach approximately <strong>{getAudienceCount(audience)}</strong> recipients.
                                </div>
                            </div>

                            {/* Type Selection */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Notification Type</label>
                                <select
                                    className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-blue-500"
                                    value={type}
                                    onChange={(e) => setType(e.target.value)}
                                >
                                    <option value="info">ℹ️ Information (Blue)</option>
                                    <option value="success">✅ Success (Green)</option>
                                    <option value="warning">⚠️ Warning (Yellow)</option>
                                    <option value="error">🚨 Urgent/Error (Red)</option>
                                </select>
                            </div>

                            {/* Content */}
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="e.g., Scheduled Maintenance this Saturday"
                                        className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                                        value={subject}
                                        onChange={(e) => setSubject(e.target.value)}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Message Body</label>
                                    <textarea
                                        rows="5"
                                        required
                                        placeholder="Enter the full announcement details here..."
                                        className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                    ></textarea>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={isSending || !subject || !message}
                                className={`w-full py-3 rounded-xl font-bold text-white flex items-center justify-center gap-2 transition-all shadow-md ${isSending
                                        ? "bg-gray-400 cursor-not-allowed"
                                        : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
                                    }`}
                            >
                                {isSending ? (
                                    <>Taking off... 🚀</>
                                ) : (
                                    <><IconSend size={20} /> Send Broadcast</>
                                )}
                            </button>
                        </form>
                    </div>
                </div>

                {/* PREVIEW COLUMN */}
                <div>
                    <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-4">Live Preview</h3>
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
                        <div className="flex gap-4">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white shadow-sm flex-shrink-0 ${type === "info" ? "bg-blue-500" :
                                    type === "success" ? "bg-green-500" :
                                        type === "warning" ? "bg-yellow-500" : "bg-red-500"
                                }`}>
                                <IconBroadcast size={20} />
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start">
                                    <h4 className="font-bold text-gray-900 text-sm leading-tight mb-1">
                                        {subject || "Subject will appear here"}
                                    </h4>
                                    <span className="text-[10px] text-gray-400">Just now</span>
                                </div>
                                <p className="text-xs text-gray-600 leading-relaxed">
                                    {message || "Your message body content will be displayed here for the user to read."}
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="mt-4 p-4 bg-yellow-50 text-yellow-800 text-xs rounded-lg border border-yellow-100 leading-relaxed">
                        <strong>Note:</strong> Broadcasts are sent immediately and cannot be undone. They will appear in the notification center for all selected users.
                    </div>
                </div>

            </div>
        </div>
    );
}
