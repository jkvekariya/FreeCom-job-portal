import { useState } from "react";
import { Link } from "react-router-dom";
import { IconTicket, IconSearch, IconFilter, IconMessageCircle, IconClock, IconCheck, IconAlertCircle } from "@tabler/icons-react";

export default function AdminSupport() {
    const [filterStatus, setFilterStatus] = useState("All");

    // Mock Support Tickets
    const [tickets] = useState([
        { id: 101, user: "John Doe", subject: "Payment failed for Pro Plan", status: "Open", priority: "High", time: "2 hours ago" },
        { id: 102, user: "Sarah Smith", subject: "How to edit my resume?", status: "Pending", priority: "Low", time: "5 hours ago" },
        { id: 103, user: "TechCorp HR", subject: "Applicant data not loading", status: "Open", priority: "High", time: "1 day ago" },
        { id: 104, user: "Mike Johnson", subject: "Delete my account request", status: "Resolved", priority: "Medium", time: "2 days ago" },
        { id: 105, user: "Emily Davis", subject: "Feature request: Dark Mode", status: "Resolved", priority: "Low", time: "3 days ago" },
    ]);

    const filteredTickets = filterStatus === "All"
        ? tickets
        : tickets.filter(t => t.status === filterStatus);

    const getStatusColor = (status) => {
        switch (status) {
            case "Open": return "bg-red-100 text-red-700 border-red-200";
            case "Pending": return "bg-yellow-100 text-yellow-700 border-yellow-200";
            case "Resolved": return "bg-green-100 text-green-700 border-green-200";
            default: return "bg-gray-100 text-gray-700";
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900">Support Tickets</h1>
                <div className="flex gap-2">
                    {["All", "Open", "Pending", "Resolved"].map(status => (
                        <button
                            key={status}
                            onClick={() => setFilterStatus(status)}
                            className={`px-3 py-1.5 text-sm font-medium rounded-lg border transition-colors ${filterStatus === status
                                    ? "bg-blue-600 text-white border-blue-600"
                                    : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
                                }`}
                        >
                            {status}
                        </button>
                    ))}
                </div>
            </div>

            {/* Ticket List */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="grid divide-y divide-gray-100">
                    {filteredTickets.map(ticket => (
                        <Link
                            to={`/admin/support/${ticket.id}`}
                            key={ticket.id}
                            className="p-5 hover:bg-gray-50 transition-colors flex items-center justify-between group"
                        >
                            <div className="flex items-start gap-4">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg shadow-sm ${ticket.priority === "High" ? "bg-red-50 text-red-600" : "bg-blue-50 text-blue-600"
                                    }`}>
                                    <IconTicket size={20} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-1">
                                        {ticket.subject}
                                    </h3>
                                    <div className="text-sm text-gray-500 flex items-center gap-2">
                                        <span className="font-medium text-gray-700">{ticket.user}</span> • {ticket.time}
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide border ${getStatusColor(ticket.status)}`}>
                                    {ticket.status}
                                </div>
                                <IconMessageCircle className="text-gray-300 group-hover:text-blue-500 transition-colors" size={20} />
                            </div>
                        </Link>
                    ))}

                    {filteredTickets.length === 0 && (
                        <div className="p-12 text-center text-gray-500">
                            No tickets found.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
