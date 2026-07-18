import { useState, useRef, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
    IconMicrophone, IconMicrophoneOff, IconVideo, IconVideoOff,
    IconPhoneOff, IconScreenShare, IconMessageCircle, IconLayoutSidebarRight,
    IconPencil, IconFileText, IconNote, IconChalkboard, IconCode, IconSend, IconClock, IconSparkles
} from "@tabler/icons-react";
import { useApplicants } from "@/context/ApplicantsContext";

export default function InterviewRoom() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { getApplicantById } = useApplicants();

    // State
    const [micOn, setMicOn] = useState(true);
    const [cameraOn, setCameraOn] = useState(true);
    const [isExpanded, setIsExpanded] = useState(false); // New State for Layout
    const [activeTab, setActiveTab] = useState("resume"); // resume, whiteboard, notes

    // Timer State
    const [timeLeft, setTimeLeft] = useState(2700); // 45 minutes in seconds

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    };

    // Chat State
    const [messages, setMessages] = useState([
        { sender: "System", text: "Interview started. Good luck!", time: "10:00 AM" }
    ]);
    const [newMessage, setNewMessage] = useState("");

    const handleSendMessage = () => {
        if (!newMessage.trim()) return;
        setMessages([...messages, { sender: "You", text: newMessage, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
        setNewMessage("");
    };

    // Code Editor State
    const [code, setCode] = useState("// Write a function to check if a string is a palindrome\nfunction isPalindrome(str) {\n  \n}");
    const [language, setLanguage] = useState("javascript");
    const [output, setOutput] = useState("");

    const runCode = () => {
        setOutput("Running tests...\n> Test Case 1: 'racecar' -> Passed\n> Test Case 2: 'hello' -> Passed\n> All tests passed!");
    };

    // Mock Data (In real app, fetch from DB)
    const safeId = id?.startsWith('app-') ? id : `app-${id}`;
    const applicant = getApplicantById(safeId) || { name: "Candidate", role: "Applicant" };

    // Whiteboard Refs
    const canvasRef = useRef(null);
    const [isDrawing, setIsDrawing] = useState(false);

    // Initialize Canvas
    useEffect(() => {
        if (activeTab === "whiteboard" && canvasRef.current) {
            const canvas = canvasRef.current;
            const ctx = canvas.getContext("2d");
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
            ctx.lineCap = "round";
            ctx.strokeStyle = "#000";
            ctx.lineWidth = 2;
        }
    }, [activeTab]);

    // Drawing Functions
    const startDrawing = ({ nativeEvent }) => {
        const { offsetX, offsetY } = nativeEvent;
        const ctx = canvasRef.current.getContext("2d");
        ctx.beginPath();
        ctx.moveTo(offsetX, offsetY);
        setIsDrawing(true);
    };

    const draw = ({ nativeEvent }) => {
        if (!isDrawing) return;
        const { offsetX, offsetY } = nativeEvent;
        const ctx = canvasRef.current.getContext("2d");
        ctx.lineTo(offsetX, offsetY);
        ctx.stroke();
    };

    const stopDrawing = () => {
        const ctx = canvasRef.current.getContext("2d");
        ctx.closePath();
        setIsDrawing(false);
    };

    const clearBoard = () => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    };

    // 🕵️ Mock Collaboration: Simulate Candidate Drawing
    const simulatePartnerDraw = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");

        // Random start point
        let x = Math.random() * canvas.width * 0.8 + 50;
        let y = Math.random() * canvas.height * 0.8 + 50;

        ctx.beginPath();
        ctx.strokeStyle = "#ef4444"; // Red color for "Candidate"
        ctx.moveTo(x, y);

        let steps = 0;
        const maxSteps = 20;

        const animateStroke = () => {
            if (steps >= maxSteps) return;

            x += (Math.random() - 0.5) * 20;
            y += (Math.random() - 0.5) * 20;

            ctx.lineTo(x, y);
            ctx.stroke();
            steps++;
            requestAnimationFrame(animateStroke);
        };
        animateStroke();

        // Reset to user color
        setTimeout(() => {
            ctx.beginPath();
            ctx.strokeStyle = "#000000";
        }, 1000);
    };

    // ✨ AI Notes Generation
    const [notes, setNotes] = useState("");
    const [isGeneratingNotes, setIsGeneratingNotes] = useState(false);

    const generateAINotes = () => {
        setIsGeneratingNotes(true);
        setTimeout(() => {
            setNotes(
                "✨ **AI Meeting Summary**\n\n" +
                "**Key Topics Discussed:**\n" +
                "- React State Management vs Context API\n" +
                "- Performance Optimization (Lazy Loading, Memoization)\n" +
                "- System Design: Scalable Notification Service\n\n" +
                "**Candidate Strengths:**\n" +
                "- Strong understanding of React hooks.\n" +
                "- Explained Big O notation clearly for the mock algorithm.\n\n" +
                "**Areas for Improvement:**\n" +
                "- Struggled slightly with database sharding concepts.\n\n" +
                "**Action Items:**\n" +
                "- Review portfolio project regarding 'Task Manager'."
            );
            setIsGeneratingNotes(false);
        }, 2000);
    };

    return (
        <div className="h-screen bg-[#111827] flex overflow-hidden font-sans text-white">

            {/* 🎥 MAIN VIDEO SECTION */}
            <div className={`${isExpanded ? 'hidden' : 'flex-1'} flex flex-col p-4 relative`}>

                {/* Header */}
                <div className="absolute top-6 left-6 z-10 bg-black/40 backdrop-blur-md px-4 py-2 rounded-lg pointer-events-none">
                    <div className="flex items-center gap-4">
                        <div>
                            <h1 className="font-bold text-lg">{applicant.name}</h1>
                            <span className="text-gray-300 text-sm">Interviewing for {applicant.role}</span>
                        </div>
                        <div className="flex items-center gap-2 bg-red-500/20 text-red-100 px-3 py-1 rounded-full border border-red-500/30">
                            <IconClock size={16} />
                            <span className="font-mono font-bold">{formatTime(timeLeft)}</span>
                        </div>
                    </div>
                </div>

                {/* Video Grid */}
                <div className="flex-1 flex items-center justify-center relative">
                    {/* Main Candidate Video (Placeholder) */}
                    <div className="w-full h-full bg-[#1F2937] rounded-2xl flex items-center justify-center relative overflow-hidden ring-1 ring-gray-700">
                        <div className="text-center">
                            <div className="w-32 h-32 rounded-full bg-gray-700 mx-auto flex items-center justify-center text-4xl mb-4">
                                👤
                            </div>
                            <p className="text-gray-400 animate-pulse">Connecting to video feed...</p>
                        </div>

                        {/* Interviewer PiP (Picture in Picture) */}
                        <div className="absolute bottom-6 right-6 w-48 h-32 bg-black/50 rounded-xl border border-gray-600 shadow-xl overflow-hidden">
                            {cameraOn ? (
                                <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                                    <span className="text-xs text-gray-400">You</span>
                                </div>
                            ) : (
                                <div className="w-full h-full bg-red-900/20 flex items-center justify-center">
                                    <IconVideoOff size={20} className="text-red-500" />
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Control Bar */}
                <div className="h-20 flex items-center justify-center gap-4 mt-4">
                    <button
                        onClick={() => setMicOn(!micOn)}
                        className={`p-4 rounded-full transition-colors ${micOn ? 'bg-[#374151] hover:bg-[#4B5563]' : 'bg-red-600 hover:bg-red-700'}`}
                    >
                        {micOn ? <IconMicrophone size={24} /> : <IconMicrophoneOff size={24} />}
                    </button>
                    <button
                        onClick={() => setCameraOn(!cameraOn)}
                        className={`p-4 rounded-full transition-colors ${cameraOn ? 'bg-[#374151] hover:bg-[#4B5563]' : 'bg-red-600 hover:bg-red-700'}`}
                    >
                        {cameraOn ? <IconVideo size={24} /> : <IconVideoOff size={24} />}
                    </button>
                    <button className="p-4 rounded-full bg-[#374151] hover:bg-[#4B5563] text-gray-300">
                        <IconScreenShare size={24} />
                    </button>
                    <button
                        onClick={() => navigate('/applicants')}
                        className="px-8 py-4 rounded-full bg-red-600 hover:bg-red-700 font-bold flex items-center gap-2"
                    >
                        <IconPhoneOff size={24} /> End Call
                    </button>
                </div>
            </div>

            {/* 🛠️ TOOLS SIDEBAR */}
            <div className={`border-l border-gray-800 bg-[#1F2937] flex flex-col transition-all duration-300 ${isExpanded ? 'flex-1' : 'w-[400px]'}`}>

                {/* Tabs */}
                <div className="flex border-b border-gray-700">
                    {[
                        { id: "resume", icon: IconFileText, label: "Resume" }, { id: "code", icon: IconCode, label: "Code" },
                        { id: "whiteboard", icon: IconChalkboard, label: "Board" },
                        { id: "chat", icon: IconMessageCircle, label: "Chat" },
                        { id: "notes", icon: IconNote, label: "Notes" }
                    ].map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex-1 py-4 flex flex-col items-center gap-1 text-xs font-medium transition-colors
                                ${activeTab === tab.id ? "bg-[#374151] text-blue-400 border-b-2 border-blue-400" : "text-gray-400 hover:bg-[#374151]/50"}
                            `}
                        >
                            <tab.icon size={20} />
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Tools Content */}
                <div className="flex-1 overflow-y-auto bg-white text-gray-900">

                    {/* RESUME TAB */}
                    {activeTab === "resume" && (
                        <div className="p-6 space-y-6">
                            <div>
                                <h3 className="text-xl font-bold">{applicant.name}</h3>
                                <p className="text-gray-500">{applicant.role}</p>
                            </div>

                            <div className="space-y-4">
                                <section>
                                    <h4 className="font-bold text-sm text-gray-400 uppercase mb-2">About</h4>
                                    <p className="text-sm text-gray-600 leading-relaxed">
                                        Passionate developer with experience in React and Node.js. (Mock Data)
                                    </p>
                                </section>
                                <section>
                                    <h4 className="font-bold text-sm text-gray-400 uppercase mb-2">Experience</h4>
                                    <div className="p-3 bg-gray-50 rounded-lg text-sm border border-gray-100">
                                        <div className="font-medium">Senior Dev @ TechCorp</div>
                                        <div className="text-gray-500 text-xs">2020 - Present</div>
                                    </div>
                                </section>
                                <section>
                                    <h4 className="font-bold text-sm text-gray-400 uppercase mb-2">Education</h4>
                                    <div className="p-3 bg-gray-50 rounded-lg text-sm border border-gray-100">
                                        <div className="font-medium">BS CS @ University</div>
                                        <div className="text-gray-500 text-xs">2016 - 2020</div>
                                    </div>
                                </section>
                            </div>
                        </div>
                    )}

                    {/* CODE EDITOR TAB (NEW) */}
                    {activeTab === "code" && (
                        <div className="h-full flex flex-col bg-[#1E1E1E]">
                            {/* Editor Toolbar */}
                            <div className="flex items-center justify-between px-4 py-2 bg-[#252526] border-b border-[#3E3E42]">
                                <div className="flex items-center gap-2">
                                    <select
                                        value={language}
                                        onChange={(e) => setLanguage(e.target.value)}
                                        className="bg-[#3C3C3C] text-gray-300 text-xs px-2 py-1 rounded outline-none border-none"
                                    >
                                        <option value="javascript">JavaScript</option>
                                        <option value="python">Python</option>
                                        <option value="java">Java</option>
                                    </select>
                                    <button
                                        onClick={() => setIsExpanded(!isExpanded)}
                                        className="text-xs text-gray-400 hover:text-white flex items-center gap-1"
                                        title={isExpanded ? "Collapse View" : "Maximize View"}
                                    >
                                        {isExpanded ? <IconLayoutSidebarRight size={16} /> : <IconLayoutSidebarRight size={16} className="rotate-180" />}
                                    </button>
                                </div>
                                <button
                                    onClick={runCode}
                                    className="text-xs px-3 py-1 bg-green-600 hover:bg-green-700 text-white rounded font-bold flex items-center gap-1"
                                >
                                    Run ▶
                                </button>
                            </div>

                            {/* Code Area */}
                            <textarea
                                value={code}
                                onChange={(e) => setCode(e.target.value)}
                                className="flex-1 w-full bg-[#1E1E1E] text-gray-300 p-4 font-mono text-sm outline-none resize-none"
                                spellCheck="false"
                            ></textarea>

                            {/* Output Console */}
                            <div className="h-32 bg-[#000000] border-t border-[#3E3E42] p-3 font-mono text-xs overflow-y-auto">
                                <span className="text-gray-500 block mb-1">console output:</span>
                                <pre className="text-green-400 whitespace-pre-wrap">{output}</pre>
                            </div>
                        </div>
                    )}

                    {/* WHITEBOARD TAB */}
                    {activeTab === "whiteboard" && (
                        <div className="h-full flex flex-col">
                            <div className="p-2 bg-gray-100 border-b border-gray-200 flex justify-end gap-2">
                                <button
                                    onClick={simulatePartnerDraw}
                                    className="text-xs px-3 py-1 bg-white border border-red-200 text-red-600 rounded hover:bg-red-50 flex items-center gap-1"
                                >
                                    <IconPencil size={14} /> Simulate Partner
                                </button>
                                <button
                                    onClick={clearBoard}
                                    className="text-xs px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-50 text-gray-700"
                                >
                                    Clear Board
                                </button>
                            </div>
                            <div className="flex-1 relative cursor-crosshair">
                                <canvas
                                    ref={canvasRef}
                                    onMouseDown={startDrawing}
                                    onMouseMove={draw}
                                    onMouseUp={stopDrawing}
                                    onMouseLeave={stopDrawing}
                                    className="w-full h-full block"
                                />
                            </div>
                            <div className="p-2 text-center text-xs text-gray-400 bg-gray-50">
                                Use your mouse to draw diagrams
                            </div>
                        </div>
                    )}

                    {/* CHAT TAB (NEW) */}
                    {activeTab === "chat" && (
                        <div className="h-full flex flex-col bg-gray-50">
                            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                                {messages.map((msg, i) => (
                                    <div key={i} className={`flex flex-col ${msg.sender === "You" ? "items-end" : "items-start"}`}>
                                        <div className={`max-w-[85%] px-4 py-2 rounded-2xl text-sm ${msg.sender === "You" ? "bg-blue-600 text-white rounded-br-none" : "bg-white border border-gray-200 text-gray-800 rounded-bl-none"}`}>
                                            {msg.text}
                                        </div>
                                        <span className="text-[10px] text-gray-400 mt-1 px-1">{msg.time}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="p-3 bg-white border-t border-gray-200 flex gap-2">
                                <input
                                    type="text"
                                    value={newMessage}
                                    onChange={(e) => setNewMessage(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                                    placeholder="Type a message..."
                                    className="flex-1 px-4 py-2 bg-gray-100 rounded-full text-sm outline-none focus:ring-2 focus:ring-blue-500/20"
                                />
                                <button onClick={handleSendMessage} className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700">
                                    <IconSend size={18} />
                                </button>
                            </div>
                        </div>
                    )}

                    {/* NOTES TAB */}
                    {activeTab === "notes" && (
                        <div className="h-full flex flex-col p-4">
                            <div className="mb-4 flex justify-between items-center">
                                <h3 className="text-sm font-bold text-gray-500 uppercase">Interview Notes</h3>
                                <button
                                    onClick={generateAINotes}
                                    disabled={isGeneratingNotes}
                                    className={`text-xs px-3 py-1.5 rounded-lg font-medium flex items-center gap-1.5 transition-all
                                        ${isGeneratingNotes
                                            ? "bg-purple-100 text-purple-400 cursor-wait"
                                            : "bg-purple-50 text-purple-600 hover:bg-purple-100 hover:shadow-sm"
                                        }`}
                                >
                                    <IconSparkles size={14} className={isGeneratingNotes ? "animate-pulse" : ""} />
                                    {isGeneratingNotes ? "Analyzing..." : "Generate AI Summary"}
                                </button>
                            </div>
                            <textarea
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                                className="flex-1 w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none resize-none text-sm leading-relaxed font-sans"
                                placeholder="Type your private interview notes here..."
                            ></textarea>
                            <button className="mt-4 w-full py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700">
                                Save Notes
                            </button>
                        </div>
                    )}

                </div>

            </div>
        </div>
    );
}
