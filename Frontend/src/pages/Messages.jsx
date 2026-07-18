import { useState, useEffect, useRef } from "react";
import { io } from "socket.io-client";
import {
    IconSearch, IconSend, IconPlus, IconList, IconUsers, IconMessage, IconSettings, IconPhone, IconVideo, IconInfoCircle, IconBriefcase
} from "@tabler/icons-react";
import { useNavigate, useLocation } from "react-router-dom";

export default function Messages() {
    const navigate = useNavigate();
    const location = useLocation();
    const [socket, setSocket] = useState(null);

    const userSession = JSON.parse(localStorage.getItem("user"));
    const currentId = userSession?.id;

    const [conversations, setConversations] = useState([]);
    const [activeChat, setActiveChat] = useState(null);
    const [messages, setMessages] = useState([]);
    const [messageInput, setMessageInput] = useState("");
    const [isLoading, setIsLoading] = useState(true);
    const messagesEndRef = useRef(null);

    // Socket Initialization
    useEffect(() => {
        const newSocket = io("http://localhost:4000");
        setSocket(newSocket);
        return () => newSocket.close();
    }, []);

    const fetchConversations = async () => {
        try {
            const endpoint = `http://localhost:4000/api/messages/conversations/company/${currentId}`;
            const res = await fetch(endpoint);
            const data = await res.json();

            const parsedConvos = data.filter(app => app.user).map(app => ({
                id: app.user.id,
                name: app.user.userName || "Applicant",
                role: app.job?.title || "Applicant",
                email: app.user.email,
                type: "user",
                lastMessage: app.lastMessage,
                lastMessageTime: app.lastMessageTime
            }));

            // Deduplicate by applicant ID, keeping the latest one
            const uniqueConvosMap = new Map();
            parsedConvos.forEach(item => {
                if (!uniqueConvosMap.has(item.id) || new Date(item.lastMessageTime) > new Date(uniqueConvosMap.get(item.id).lastMessageTime)) {
                    uniqueConvosMap.set(item.id, item);
                }
            });
            let uniqueConvos = Array.from(uniqueConvosMap.values()).sort((a, b) => new Date(b.lastMessageTime) - new Date(a.lastMessageTime));

            let targetChat = null;
            if (location.state?.activeUserId) {
                targetChat = uniqueConvos.find(c => c.id === location.state.activeUserId);
                if (!targetChat) {
                    targetChat = {
                        id: location.state.activeUserId,
                        name: location.state.activeUserName || "Applicant",
                        role: location.state.activeUserRole || "Candidate",
                        type: "user"
                    };
                    uniqueConvos = [targetChat, ...uniqueConvos];
                }
            }

            setConversations(uniqueConvos);
            if (uniqueConvos.length > 0 && !activeChat) {
                setActiveChat(targetChat ? targetChat : uniqueConvos[0]);
            }
        } catch (err) {
            console.error("Failed to load conversations:", err);
        } finally {
            setIsLoading(false);
        }
    };

    // Load initial conversations logic
    useEffect(() => {
        if (currentId) fetchConversations();
    }, [currentId, location.state]);

    // History and Connection Room Logic
    useEffect(() => {
        if (!activeChat || !currentId) return;

        const fetchHistory = async () => {
            try {
                const res = await fetch(`http://localhost:4000/api/messages/${currentId}/${activeChat.id}`);
                const data = await res.json();
                const formatted = data.map(msg => ({
                    id: msg.id,
                    sender: (msg.senderUserId === currentId || msg.senderCompanyId === currentId) ? "me" : "other",
                    text: msg.content,
                    time: new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                }));
                setMessages(formatted);
            } catch (err) {
                console.error("Failed to fetch message history:", err);
            }
        };

        fetchHistory();

        const roomIds = [currentId, activeChat.id].sort();
        const roomId = `${roomIds[0]}_${roomIds[1]}`;

        if (socket) {
            socket.emit("join_room", roomId);
        }
    }, [activeChat, currentId, socket]);

    // Handle New Incoming Web Socket Message 
    useEffect(() => {
        if (!socket) return;
        const handleReceive = (data) => {
            setMessages((prev) => {
                const incomingTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                const isDuplicate = prev.some(m => m.text === data.message && m.sender === "other" && m.time === incomingTime);
                if (isDuplicate) return prev;

                return [...prev, {
                    id: Date.now() + Math.random(),
                    sender: "other",
                    text: data.message,
                    time: incomingTime
                }];
            });

            // Re-fetch conversation to refresh sidebar last_messages
            fetchConversations();
        };

        socket.on("receive_message", handleReceive);
        return () => socket.off("receive_message", handleReceive);
    }, [socket, currentId]);

    // Automatic scroll
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!messageInput.trim() || !activeChat) return;

        const text = messageInput;
        setMessageInput("");

        const newMessage = {
            id: Date.now() + Math.random(),
            sender: "me",
            text: text,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages((prev) => [...prev, newMessage]);

        const roomIds = [currentId, activeChat.id].sort();
        const roomId = `${roomIds[0]}_${roomIds[1]}`;

        if (socket) {
            socket.emit("send_message", { message: text, room: roomId });
        }

        try {
            await fetch("http://localhost:4000/api/messages/send", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    content: text,
                    senderUserId: null,
                    senderCompanyId: currentId,
                    receiverUserId: activeChat.id,
                    receiverCompanyId: null
                })
            });
            fetchConversations();
        } catch (err) {
            console.error("Failed to persist message:", err);
        }
    };

    const sidebarItems = [
        { icon: <IconPlus size={22} />, label: "Post a Job", path: "/post-job", active: false },
        { icon: <IconList size={22} />, label: "Manage Jobs", path: "/manage-jobs", active: false },
        { icon: <IconUsers size={22} />, label: "Applicants", path: "/applicants", active: false },
        { icon: <IconMessage size={22} />, label: "Messages", path: "/messages", active: true },
        { icon: <IconSettings size={22} />, label: "Settings", path: "/settings", active: false },
    ];

    const formatTime = (dateString) => {
        if (!dateString) return "";
        const date = new Date(dateString);
        const now = new Date();
        const isToday = date.getDate() === now.getDate() && date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
        if (isToday) {
            return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        }
        return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
    };

    return (
        <div className="flex h-[calc(100dvh-65px)] w-full bg-[#F0F2F5] font-sans overflow-hidden">
            {/* 🔹 SIDEBAR */}
            <aside className="w-80 bg-white border-r border-[#E5E7EB] px-6 py-8 hidden md:block sticky top-0 h-full overflow-y-auto shrink-0 z-20">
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

            {/* Main Chat Layout Area */}
            <main className="flex-1 flex max-w-[1600px] overflow-hidden">

                {/* Contacts Sidebar List */}
                <div className="w-[320px] lg:w-[400px] bg-white/90 backdrop-blur-3xl border-r border-[#E5E9F0] flex flex-col z-10 shadow-[8px_0_32px_rgba(0,0,0,0.015)] relative">
                    <div className="p-8 pb-5">
                        <h2 className="text-xl font-bold text-gray-900 mb-4 tracking-tight">Messages</h2>
                        <div className="relative group">
                            <IconSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-500 transition-colors" size={20} />
                            <input
                                type="text"
                                placeholder="Search applicants..."
                                className="w-full bg-[#F4F7F9] border-2 border-transparent text-gray-900 text-sm font-medium rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white transition-all shadow-inner"
                            />
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-2 scrollbar-hide">
                        {isLoading ? (
                            <div className="flex justify-center py-10"><div className="w-8 h-8 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div></div>
                        ) : conversations.length === 0 ? (
                            <div className="text-center py-16 px-6 text-gray-400">
                                <div className="w-20 h-20 bg-gray-50 rounded-[2rem] flex items-center justify-center mx-auto mb-6 border border-gray-100"><IconMessage size={32} /></div>
                                <p className="text-sm font-medium leading-relaxed">No applications or messages yet. They will appear here when candidates apply.</p>
                            </div>
                        ) : (
                            conversations.map((chat) => (
                                <div
                                    key={chat.id}
                                    onClick={() => setActiveChat(chat)}
                                    className={`relative p-3.5 rounded-xl cursor-pointer transition-all duration-300 ${activeChat?.id === chat.id ? "bg-gradient-to-b from-indigo-600 to-indigo-700 shadow-lg shadow-indigo-600/20 transform scale-[1.02] border border-indigo-500" : "hover:bg-gray-50 bg-white border border-gray-100 hover:border-indigo-100 hover:shadow-md"}`}
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="relative flex-shrink-0">
                                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-base font-bold shadow-sm ${activeChat?.id === chat.id ? "bg-white/20 text-white" : "bg-gradient-to-br from-gray-100 to-gray-200 text-gray-600 border border-white"}`}>
                                                {chat.name.charAt(0)}
                                            </div>
                                            <div className={`absolute -bottom-1 -right-1 w-4 h-4 border-2 ${activeChat?.id === chat.id ? 'border-indigo-700' : 'border-white'} bg-green-500 rounded-full`}></div>
                                        </div>
                                        <div className="flex-1 min-w-0 pr-1">
                                            <div className="flex justify-between items-center mb-1">
                                                <h3 className={`font-bold text-sm truncate pr-3 ${activeChat?.id === chat.id ? "text-white" : "text-gray-900"}`}>{chat.name}</h3>
                                                <span className={`text-[11px] font-bold tracking-wide whitespace-nowrap ${activeChat?.id === chat.id ? "text-indigo-200" : "text-gray-400"}`}>{formatTime(chat.lastMessageTime)}</span>
                                            </div>
                                            <p className={`text-xs font-bold uppercase tracking-wider mb-1.5 truncate ${activeChat?.id === chat.id ? "text-indigo-300" : "text-indigo-600"}`}>{chat.role}</p>
                                            <p className={`text-xs leading-snug truncate ${activeChat?.id === chat.id ? "text-indigo-100" : "text-gray-500"}`}>{chat.lastMessage || "Completed Application"}</p>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* Active Message Interface */}
                <div className="flex-1 flex flex-col bg-white relative min-w-0">
                    {activeChat ? (
                        <>
                            {/* Stylish Header Area */}
                            <div className="absolute top-0 left-0 right-0 z-10 bg-white/70 backdrop-blur-2xl border-b border-gray-100 px-6 py-4 flex justify-between items-center">
                                <div className="flex items-center gap-5">
                                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-50 to-blue-50 border border-indigo-100 shadow-sm flex items-center justify-center text-indigo-700 text-base font-bold">
                                        {activeChat.name.charAt(0)}
                                    </div>
                                    <div>
                                        <h2 className="font-bold text-gray-900 text-lg flex items-center gap-3">
                                            {activeChat.name}
                                            <span className="px-2.5 py-1 rounded-lg bg-green-100/50 border border-green-200 text-green-700 text-[10px] uppercase tracking-widest font-bold">Online</span>
                                        </h2>
                                        <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-1.5 font-medium">
                                            Applying for <span className="text-indigo-600 font-bold">{activeChat.role}</span>
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <button className="w-9 h-9 rounded-xl bg-white border border-gray-200 text-gray-500 flex items-center justify-center hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm"><IconPhone size={18} stroke={2} /></button>
                                    <button className="w-9 h-9 rounded-xl bg-white border border-gray-200 text-gray-500 flex items-center justify-center hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm"><IconVideo size={18} stroke={2} /></button>
                                    <div className="w-px h-6 bg-gray-200 mx-1"></div>
                                    <button className="w-9 h-9 rounded-xl bg-white border border-gray-200 text-gray-500 flex items-center justify-center hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm"><IconInfoCircle size={18} stroke={2} /></button>
                                </div>
                            </div>

                            {/* Chat View */}
                            <div className="flex-1 overflow-y-auto pt-[84px] pb-6 px-4 md:px-8 space-y-4 scrollbar-hide bg-[#F8FAFC]">
                                <div className="flex justify-center my-8">
                                    <div className="px-5 py-2 rounded-full bg-white border border-gray-100 shadow-sm text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                                        Beginning of conversation
                                    </div>
                                </div>
                                {messages.map((msg, index) => {
                                    const isMe = msg.sender === "me";
                                    return (
                                        <div key={msg.id} className={`flex ${isMe ? "justify-end" : "justify-start"} items-end gap-3 max-w-[85%] ${isMe ? "ml-auto" : "mr-auto"}`}>
                                            {!isMe && (
                                                <div className={`w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-100 to-indigo-200 flex-shrink-0 flex items-center justify-center font-bold text-xs text-indigo-700 shadow-sm`}>
                                                    {activeChat.name.charAt(0)}
                                                </div>
                                            )}

                                            <div className={`flex flex-col ${isMe ? "items-end" : "items-start"}`}>
                                                <div className={`px-4 py-2.5 shadow-sm text-sm leading-relaxed relative ${isMe ? "bg-[#2563EB] text-white font-medium rounded-2xl rounded-tr-sm" : "bg-white border border-gray-100 text-gray-800 rounded-2xl rounded-tl-sm font-medium"}`}>
                                                    {msg.text}
                                                </div>
                                                <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mt-2 px-2">{msg.time}</span>
                                            </div>
                                        </div>
                                    );
                                })}
                                <div ref={messagesEndRef} className="h-4" />
                            </div>

                            {/* Sticky Bottom Input Field */}
                            <div className="relative p-4 pt-3 bg-[#F8FAFC] flex-shrink-0">
                                <form onSubmit={handleSendMessage} className="max-w-5xl mx-auto flex items-end gap-3 bg-white p-2 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-gray-100 focus-within:ring-4 focus-within:ring-indigo-500/10 focus-within:border-indigo-300 transition-all">
                                    <button type="button" className="p-2.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors"><IconPlus size={20} stroke={2} /></button>
                                    <div className="flex-1 max-h-32 overflow-y-auto scrollbar-hide py-1">
                                        <textarea
                                            placeholder={`Write to ${activeChat.name}...`}
                                            className="w-full bg-transparent outline-none text-gray-900 text-sm px-2 resize-none placeholder-gray-400 font-medium h-[40px] leading-[40px]"
                                            value={messageInput}
                                            onChange={(e) => setMessageInput(e.target.value)}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' && !e.shiftKey) {
                                                    e.preventDefault();
                                                    handleSendMessage(e);
                                                }
                                            }}
                                        />
                                    </div>
                                    <button type="submit" disabled={!messageInput.trim()} className="p-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-lg shadow-indigo-600/30 disabled:opacity-50 disabled:shadow-none transition-all duration-200 transform active:scale-95"><IconSend size={20} stroke={2} /></button>
                                </form>
                            </div>
                        </>
                    ) : (
                        <div className="flex-1 flex flex-col items-center justify-center bg-[#F8FAFC]">
                            <div className="w-20 h-20 mb-6 rounded-3xl bg-white shadow-2xl shadow-indigo-100/50 flex items-center justify-center border border-indigo-50 transform -rotate-12 transition-transform hover:rotate-0 duration-500">
                                <IconMessage size={40} className="text-indigo-500/80" stroke={1.5} />
                            </div>
                            <h2 className="text-xl font-bold text-gray-900 mb-2 tracking-tight">Your Inbox</h2>
                            <p className="text-gray-500 text-sm max-w-sm text-center font-medium leading-relaxed">Select a candidate's conversation from the sidebar to start reviewing their application and messaging them directly.</p>
                        </div>
                    )}
                </div>
            </main>

            {/* Embedded styles for hiding scrollbar globally in messages component */}
            <style jsx="true">{`
                .scrollbar-hide::-webkit-scrollbar {
                    display: none;
                }
                .scrollbar-hide {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
            `}</style>
        </div>
    );
}

