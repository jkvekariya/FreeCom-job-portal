import { useState, useEffect, useRef } from "react";
import { io } from "socket.io-client";
import {
    IconPlus, IconList, IconUsers, IconSettings, IconMessage, IconSearch, IconSend, IconPaperclip, IconDotsVertical, IconPhone, IconVideo
} from "@tabler/icons-react";
import { useNavigate, useLocation } from "react-router-dom";

export default function UserMessages() {
    const navigate = useNavigate();
    const location = useLocation();
    const [socket, setSocket] = useState(null);

    // Current logged-in entity
    const user = JSON.parse(localStorage.getItem("user"));
    const isCompany = false;
    const currentId = user?.id;

    const MOCK_CONVERSATIONS = [
        { id: "mock1", name: "Google", role: "Senior Frontend Engineer", lastMessage: "Great! Your interview is scheduled.", time: "10:30 AM", unread: 2, avatar: null, online: true, type: "company" },
        { id: "mock2", name: "TechStart", role: "Product Designer", lastMessage: "We've received your updated portfolio.", time: "Yesterday", unread: 0, avatar: null, online: false, type: "company" },
        { id: "mock3", name: "Amazon", role: "Backend Developer", lastMessage: "Are you open to relocating?", time: "Oct 24", unread: 0, avatar: null, online: false, type: "company" },
        { id: "mock4", name: "Microsoft", role: "Full Stack Dev", lastMessage: "Looking forward to speaking with you.", time: "Oct 22", unread: 0, avatar: null, online: true, type: "company" },
    ];

    const MOCK_MESSAGES = [
        { id: 1, sender: "other", text: "Hi, thanks for applying to the Senior Frontend Engineer role at Google.", time: "10:00 AM" },
        { id: 2, sender: "me", text: "Hi! Thank you for reviewing my application. I'm very interested in the position.", time: "10:05 AM" },
        { id: 3, sender: "other", text: "We were impressed with your experience. Would you be available for a technical interview this Thursday?", time: "10:15 AM" },
        { id: 4, sender: "me", text: "Yes, Thursday works perfectly for me. What time were you thinking?", time: "10:20 AM" },
        { id: 5, sender: "other", text: "Great! Your interview is scheduled.", time: "10:30 AM" },
    ];

    const [conversations, setConversations] = useState(MOCK_CONVERSATIONS);
    const [activeChat, setActiveChat] = useState(MOCK_CONVERSATIONS[0]);
    const [messages, setMessages] = useState(MOCK_MESSAGES);
    const [messageInput, setMessageInput] = useState("");
    const messagesEndRef = useRef(null);

    // 1. Establish Socket Connection
    useEffect(() => {
        const newSocket = io("http://localhost:4000");
        setSocket(newSocket);

        return () => newSocket.close();
    }, []);

    // 2. Fetch Conversations List on Mount
    useEffect(() => {
        const fetchConversations = async () => {
            try {
                const endpoint = `http://localhost:4000/api/messages/conversations/user/${currentId}`;

                const res = await fetch(endpoint);
                const data = await res.json();

                // Parse applications into standard conversation objects
                const parsedConvos = data
                    .filter(app => app.job?.company)
                    .map(app => {
                        return {
                            id: app.job.company.id,
                            name: app.job.company.companyName,
                            role: app.job.title,
                            type: "company"
                        };
                    });

                // Deduplicate by ID
                const uniqueConvos = Array.from(new Map(parsedConvos.map(item => [item.id, item])).values());

                let finalConvos = uniqueConvos;
                let targetChat = null;

                if (location.state?.activeUserId) {
                    targetChat = uniqueConvos.find(c => c.id === location.state.activeUserId);
                    if (!targetChat) {
                        targetChat = {
                            id: location.state.activeUserId,
                            name: location.state.activeUserName || "Company",
                            role: location.state.activeUserRole || "Recruitment",
                            type: "company"
                        };
                        finalConvos = [targetChat, ...uniqueConvos];
                    }
                }

                if (finalConvos.length > 0) {
                    setConversations(finalConvos);
                    setActiveChat(targetChat ? targetChat : finalConvos[0]);
                } else {
                    setConversations([]);
                    setActiveChat(null);
                }

            } catch (err) {
                console.error("Failed to load conversations:", err);
            }
        };

        if (currentId) fetchConversations();
    }, [currentId, isCompany, location.state]);

    // 3. Fetch Message History & Join Socket Room when Active Chat changes
    useEffect(() => {
        if (!activeChat || !currentId) return;

        const fetchHistory = async () => {
            try {
                const res = await fetch(`http://localhost:4000/api/messages/${currentId}/${activeChat.id}`);
                const data = await res.json();

                // Map Postgres data to UI state
                const formatted = data.map(msg => ({
                    id: msg.id,
                    sender: (msg.senderUserId === currentId || msg.senderCompanyId === currentId) ? "me" : "other",
                    text: msg.content,
                    time: new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                }));
                if (formatted.length > 0) {
                    setMessages(formatted);
                } else if (String(activeChat.id).startsWith("mock")) {
                    setMessages(MOCK_MESSAGES); // Restore mock messages if switching back to mock user
                } else {
                    setMessages([]); // Empty chat for real users with 0 history
                }
            } catch (err) {
                console.error("Failed to fetch message history:", err);
            }
        };

        fetchHistory();

        // Generate deterministic Room ID (sorted alphabetically)
        const roomIds = [currentId, activeChat.id].sort();
        const roomId = `${roomIds[0]}_${roomIds[1]}`;

        if (socket) {
            socket.emit("join_room", roomId);
        }

    }, [activeChat, currentId, socket]);

    // 4. Listen for live Socket Broadcasts
    useEffect(() => {
        if (!socket) return;

        const handleReceive = (data) => {
            const incomingMessage = {
                id: Date.now(),
                sender: "other",
                text: data.message,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };
            setMessages((prev) => [...prev, incomingMessage]);
        };

        socket.on("receive_message", handleReceive);
        return () => socket.off("receive_message", handleReceive);
    }, [socket]);

    // 5. Auto-scroll to bottom of chat
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!messageInput.trim() || !activeChat) return;

        const text = messageInput;
        setMessageInput(""); // Optimistic clear

        // Optimistic UI update
        const newMessage = {
            id: Date.now(),
            sender: "me",
            text: text,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages((prev) => [...prev, newMessage]);

        // 1. Emit to Socket
        const roomIds = [currentId, activeChat.id].sort();
        const roomId = `${roomIds[0]}_${roomIds[1]}`;

        if (socket) {
            socket.emit("send_message", { message: text, room: roomId });
        }

        // 2. Persist to Postgres (skip if mocked)
        if (String(activeChat.id).startsWith("mock")) return;

        try {
            const payload = {
                content: text,
                senderUserId: currentId,
                senderCompanyId: null,
                receiverUserId: null,
                receiverCompanyId: activeChat.id // activeChat.id in UserMessages is the company's ID!
            };

            await fetch("http://localhost:4000/api/messages/send", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });
        } catch (err) {
            console.error("Failed to persist message:", err);
            alert("Message failed to send.");
        }
    };

    const sidebarItems = [
        { icon: <IconPlus size={20} />, label: "Home", path: "/", active: false },
        { icon: <IconList size={20} />, label: "Saved Jobs", path: "/user/saved-jobs", active: false },
        { icon: <IconUsers size={20} />, label: "Applications", path: "/user/applications", active: false },
        { icon: <IconMessage size={20} />, label: "Messages", path: "/user-messages", active: true },];

    return (
        <div className="flex h-[calc(100vh-65px)] w-full bg-[#F0F2F5] font-sans overflow-hidden">
            {/* SIDEBAR */}
            {/* <aside className="w-20 lg:w-72 bg-white border-r border-[#E5E7EB] px-4 lg:px-6 py-8 flex flex-col items-center lg:items-stretch">
                <h2 className="hidden lg:block text-2xl font-bold text-[#111827] mb-10 tracking-tight px-2">
                    Candidate Portal
                </h2>
                <div className="lg:hidden mb-8 text-[#2563EB]"><IconUsers size={32} /></div>
                <nav className="space-y-2 w-full">
                    {sidebarItems.map((item, index) => (
                        <button key={index} onClick={() => navigate(item.path)} className={`w-full flex items-center justify-center lg:justify-start gap-4 px-3 lg:px-4 py-3 rounded-xl text-[15px] font-medium transition-all group ${item.active ? "bg-[#EFF6FF] text-[#2563EB]" : "text-[#4B5563] hover:bg-[#F3F4F6] hover:text-[#1F2937]"}`}>
                            <span className={item.active ? "text-[#2563EB]" : "text-[#9CA3AF] group-hover:text-[#1F2937]"}>{item.icon}</span>
                            <span className="hidden lg:block">{item.label}</span>
                        </button>
                    ))}
                </nav>
            </aside> */}

            {/* CHAT INTERFACE */}
            <main className="flex-1 flex max-w-[1600px] h-full">
                {/* CONTACT LIST */}
                <div className="w-80 border-r border-[#E5E7EB] bg-white flex flex-col h-full">
                    <div className="p-6 border-b border-[#E5E7EB]">
                        <h1 className="text-xl font-bold text-[#111827] mb-4">Messages</h1>
                        <div className="relative">
                            <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input type="text" placeholder="Search conversations..." className="w-full pl-10 pr-4 py-2 bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg outline-none focus:border-[#2563EB] text-sm" />
                        </div>
                    </div>
                    <div className="flex-1 overflow-y-auto">
                        {conversations.length === 0 ? (
                            <div className="p-6 text-center text-gray-500 text-sm">No conversations found.</div>
                        ) : conversations.map((chat) => (
                            <div key={chat.id} onClick={() => setActiveChat(chat)} className={`px-6 py-4 border-b border-[#F3F4F6] cursor-pointer transition-colors hover:bg-gray-50 ${activeChat?.id === chat.id ? "bg-blue-50/50 hover:bg-blue-50" : ""}`}>
                                <div className="flex justify-between items-start mb-1">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-lg">🏢</div>
                                        <div>
                                            <div className="font-semibold text-[#111827] text-sm line-clamp-1">{chat.name}</div>
                                            <div className="text-xs text-[#6B7280] line-clamp-1">{chat.role}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* ACTIVE CHAT WINDOW */}
                <div className="flex-1 flex flex-col bg-[#F9FAFB] h-full">
                    {activeChat ? (
                        <>
                            {/* CHAT HEADER */}
                            <div className="bg-white px-6 py-4 border-b border-[#E5E7EB] flex justify-between items-center flex-shrink-0">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-lg shadow-sm">🏢</div>
                                    <div>
                                        <h2 className="font-bold text-[#111827]">{activeChat.name}</h2>
                                        <p className="text-xs text-[#6B7280]">Application for <span className="font-medium text-[#2563EB]">{activeChat.role}</span></p>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <button className="p-2 text-[#6B7280] hover:bg-gray-100 rounded-lg"><IconPhone size={20} /></button>
                                    <button className="p-2 text-[#6B7280] hover:bg-gray-100 rounded-lg"><IconVideo size={20} /></button>
                                </div>
                            </div>

                            {/* MESSAGES AREA */}
                            <div className="flex-1 overflow-y-auto p-6 space-y-4">
                                {messages.map((msg) => (
                                    <div key={msg.id} className={`flex ${msg.sender === "me" ? "justify-end" : "justify-start"}`}>
                                        <div className={`flex flex-col max-w-[70%] ${msg.sender === "me" ? "items-end" : "items-start"}`}>
                                            <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${msg.sender === "me" ? "bg-[#2563EB] text-white rounded-tr-none" : "bg-white border border-[#E5E7EB] text-[#111827] rounded-tl-none shadow-sm"}`}>
                                                {msg.text}
                                            </div>
                                            <span className="text-[11px] text-[#9CA3AF] mt-1 px-1">{msg.time}</span>
                                        </div>
                                    </div>
                                ))}
                                <div ref={messagesEndRef} />
                            </div>

                            {/* MESSAGE INPUT */}
                            <div className="p-4 bg-white border-t border-[#E5E7EB] flex-shrink-0">
                                <form onSubmit={handleSendMessage} className="flex gap-4 items-end max-w-4xl mx-auto">
                                    <button type="button" className="p-3 text-[#9CA3AF] hover:text-[#4B5563] hover:bg-gray-100 rounded-xl"><IconPaperclip size={20} /></button>
                                    <div className="flex-1 bg-[#F3F4F6] rounded-xl flex items-center px-4 py-2 border border-transparent focus-within:border-[#2563EB] focus-within:bg-white">
                                        <input type="text" placeholder="Write a message..." className="flex-1 bg-transparent outline-none text-[#111827] py-2" value={messageInput} onChange={(e) => setMessageInput(e.target.value)} />
                                    </div>
                                    <button type="submit" disabled={!messageInput.trim()} className="p-3 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-xl shadow-sm disabled:opacity-50"><IconSend size={20} /></button>
                                </form>
                            </div>
                        </>
                    ) : (
                        <div className="flex-1 flex items-center justify-center text-gray-400">
                            <div className="text-center">
                                <IconMessage size={48} className="mx-auto mb-4 opacity-50" />
                                <p>Select a conversation to start messaging</p>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
