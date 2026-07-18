import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { IconArrowLeft, IconSend, IconCheck, IconUser, IconBuildingSkyscraper } from "@tabler/icons-react";
import { useToast } from "@/context/ToastContext";

export default function SupportTicketDetails() {
    const { id } = useParams();
    const toast = useToast();
    const [status, setStatus] = useState("Open");
    const [reply, setReply] = useState("");

    // Mock Ticket Data
    const ticket = {
        id: id,
        user: "John Doe",
        type: "User", // or Company
        subject: "Payment failed for Pro Plan",
        created: "2 hours ago",
        status: status,
        messages: [
            { id: 1, sender: "John Doe", text: "Hi, I tried to upgrade to Pro but my card was declined. Can you check?", time: "2 hours ago", isAdmin: false },
            { id: 2, sender: "Support Agent", text: "Hello John, checking on that for you. Which card provider are you using?", time: "1 hour ago", isAdmin: true },
            { id: 3, sender: "John Doe", text: "I am using Visa.", time: "45 mins ago", isAdmin: false }
        ]
    };

    const [messages, setMessages] = useState(ticket.messages);

    const handleSend = (e) => {
        e.preventDefault();
        if (!reply.trim()) return;

        const newMsg = {
            id: Date.now(),
            sender: "Support Agent",
            text: reply,
            time: "Just now",
            isAdmin: true
        };

        setMessages([...messages, newMsg]);
        setReply("");
    };

    const handleResolve = () => {
        setStatus("Resolved");
        toast.success("Ticket marked as Resolved!");
    };

    return (
        <div className="h-[calc(100vh-8rem)] flex flex-col bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">

            {/* HEADER */}
            <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                <div className="flex items-center gap-4">
                    <Link to="/admin/support" className="p-2 hover:bg-white rounded-lg transition-colors border border-transparent hover:border-gray-200 text-gray-500 hover:text-gray-900">
                        <IconArrowLeft size={20} />
                    </Link>
                    <div>
                        <h2 className="font-bold text-gray-900 leading-tight">{ticket.subject}</h2>
                        <div className="text-xs text-gray-500 mt-0.5 flex items-center gap-1">
                            Ticket #{id} • via {ticket.user}
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide border ${status === "Resolved" ? "bg-green-100 text-green-700 border-green-200" : "bg-red-100 text-red-600 border-red-200"}`}>
                        {status}
                    </span>
                    {status !== "Resolved" && (
                        <button
                            onClick={handleResolve}
                            className="px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white text-sm font-bold rounded-lg transition-colors flex items-center gap-2"
                        >
                            <IconCheck size={16} /> Mark Resolved
                        </button>
                    )}
                </div>
            </div>

            {/* CHAT AREA */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50">
                {messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.isAdmin ? "justify-end" : "justify-start"}`}>
                        <div className={`flex gap-3 max-w-[80%] ${msg.isAdmin ? "flex-row-reverse" : ""}`}>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold ${msg.isAdmin ? "bg-blue-600 text-white" : "bg-white border border-gray-200 text-gray-700"}`}>
                                {msg.isAdmin ? "AD" : "JD"}
                            </div>
                            <div>
                                <div className={`p-4 rounded-2xl shadow-sm text-sm leading-relaxed ${msg.isAdmin
                                        ? "bg-blue-600 text-white rounded-tr-none"
                                        : "bg-white border border-gray-200 text-gray-800 rounded-tl-none"
                                    }`}>
                                    {msg.text}
                                </div>
                                <div className={`text-[10px] text-gray-400 mt-1 ${msg.isAdmin ? "text-right" : "text-left"}`}>
                                    {msg.time}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* INPUT AREA */}
            <div className="p-4 border-t border-gray-200 bg-white">
                <form onSubmit={handleSend} className="flex gap-4">
                    <input
                        type="text"
                        value={reply}
                        onChange={(e) => setReply(e.target.value)}
                        placeholder="Type your reply..."
                        className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
                    />
                    <button
                        type="submit"
                        disabled={!reply.trim() || status === "Resolved"}
                        className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white font-bold rounded-xl transition-colors flex items-center gap-2"
                    >
                        <IconSend size={20} /> Send
                    </button>
                </form>
            </div>

        </div>
    );
}
