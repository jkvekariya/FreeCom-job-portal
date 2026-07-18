import { useState, useEffect } from "react";
import { IconFlame, IconTrophy, IconPlayerPlay, IconCheck, IconRotateClockwise, IconCode } from "@tabler/icons-react";
// import confetti from "canvas-confetti";
import { useToast } from "@/context/ToastContext";
import { useKarma } from "@/context/KarmaContext";

export default function DailyChallenge() {
    const toast = useToast();
    const { addKarma } = useKarma();
    const [streak, setStreak] = useState(0);
    const [lastPlayed, setLastPlayed] = useState(null);
    const [code, setCode] = useState("// Write a function to reverse a string\nfunction reverseString(str) {\n  return str.split('').reverse().join('');\n}");
    const [isSolved, setIsSolved] = useState(false);
    const [timeLeft, setTimeLeft] = useState("");

    // --- MOCK CHALLENGE DATA ---
    const challenge = {
        title: "Reverse a String",
        difficulty: "Easy",
        description: "Write a function that reverses a string. The input string is given as an array of characters.",
        example: "Input: ['h','e','l','l','o'] \nOutput: ['o','l','l','e','h']"
    };

    // --- STREAK LOGIC ---
    useEffect(() => {
        const savedStreak = parseInt(localStorage.getItem("daily_streak") || "0");
        const savedLastPlayed = localStorage.getItem("last_played_date");
        setStreak(savedStreak);
        setLastPlayed(savedLastPlayed);

        // Check if already solved today
        const today = new Date().toDateString();
        if (savedLastPlayed === today) {
            setIsSolved(true);
        }

        // Countdown Timer
        const interval = setInterval(() => {
            const now = new Date();
            const tomorrow = new Date(now);
            tomorrow.setDate(tomorrow.getDate() + 1);
            tomorrow.setHours(0, 0, 0, 0);
            const diff = tomorrow - now;

            const hours = Math.floor(diff / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            setTimeLeft(`${hours}h ${minutes}m`);
        }, 60000);

        return () => clearInterval(interval);
    }, []);

    const handleSubmit = () => {
        if (isSolved) return;

        // Mock Validation
        toast.success("Test Cases Passed! 🚀");
        addKarma(20, "Daily Challenge Solved! 🔥");
        // confetti({
        //     particleCount: 150,
        //     spread: 70,
        //     origin: { y: 0.6 }
        // });

        const today = new Date().toDateString();
        const newStreak = streak + 1;

        setStreak(newStreak);
        setIsSolved(true);
        setLastPlayed(today);

        localStorage.setItem("daily_streak", newStreak);
        localStorage.setItem("last_played_date", today);

        // Bonus for 7-day streak (mock)
        if (newStreak % 7 === 0) {
            addKarma(100, "7-Day Streak Bonus! 🏆");
        }
    };

    return (
        <div className="min-h-screen bg-[#0F111A] text-white font-sans p-6 md:p-12">

            {/* HEADER */}
            <header className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
                <div>
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent flex items-center gap-2">
                        <IconCode size={32} className="text-orange-500" /> Daily Coding Challenge
                    </h1>
                    <p className="text-gray-400 mt-1">Solve one problem every day to keep your streak alive.</p>
                </div>

                <div className="flex gap-4">
                    <div className="bg-[#1F2937] px-6 py-3 rounded-2xl flex items-center gap-3 border border-gray-800 shadow-lg relative overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-red-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <div className="p-2 bg-orange-500/20 text-orange-400 rounded-lg">
                            <IconFlame size={24} className="animate-pulse" />
                        </div>
                        <div>
                            <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Current Streak</p>
                            <p className="text-2xl font-bold text-white">{streak} Days</p>
                        </div>
                    </div>
                </div>
            </header>

            {/* MAIN CONTENT */}
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* 👈 LEFT: PROBLEMs CARD */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-[#1F2937] rounded-2xl p-6 border border-gray-800 shadow-xl">
                        <div className="flex justify-between items-start mb-4">
                            <span className="px-3 py-1 bg-green-500/20 text-green-400 text-xs font-bold rounded-full border border-green-500/30">
                                {challenge.difficulty}
                            </span>
                            <span className="text-xs text-gray-500 flex items-center gap-1">
                                <IconRotateClockwise size={12} /> Resets in {timeLeft}
                            </span>
                        </div>
                        <h2 className="text-xl font-bold mb-4">{challenge.title}</h2>
                        <p className="text-gray-300 text-sm leading-relaxed mb-6">
                            {challenge.description}
                        </p>
                        <div className="bg-[#111827] p-4 rounded-xl border border-gray-700 font-mono text-xs text-gray-300">
                            <pre>{challenge.example}</pre>
                        </div>
                    </div>

                    {/* Leaderboard Mock */}
                    <div className="bg-[#1F2937] rounded-2xl p-6 border border-gray-800 shadow-xl">
                        <h3 className="font-bold text-gray-300 flex items-center gap-2 mb-4">
                            <IconTrophy size={18} className="text-yellow-400" /> Top Streaks
                        </h3>
                        <div className="space-y-3">
                            {[
                                { name: "Sarah Connor", streak: 142, avatar: "👩‍💻" },
                                { name: "John Wick", streak: 89, avatar: "🧔" },
                                { name: "You", streak: streak, avatar: "👤" }
                            ].map((user, i) => (
                                <div key={i} className={`flex items-center justify-between p-3 rounded-lg ${user.name === "You" ? "bg-blue-600/20 border border-blue-500/50" : "bg-[#111827]"}`}>
                                    <div className="flex items-center gap-3">
                                        <span className="text-lg">{user.avatar}</span>
                                        <span className="text-sm font-medium text-gray-200">{user.name}</span>
                                    </div>
                                    <span className="text-xs font-bold text-orange-400">🔥 {user.streak}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* 👉 RIGHT: EDITOR */}
                <div className="lg:col-span-2 flex flex-col h-[600px] bg-[#1F2937] rounded-2xl border border-gray-800 overflow-hidden shadow-xl">
                    {/* Toolbar */}
                    <div className="bg-[#111827] px-4 py-3 flex justify-between items-center border-b border-gray-800">
                        <div className="flex gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                            <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        </div>
                        <span className="text-xs text-gray-500 font-mono">main.js</span>
                    </div>

                    {/* Code Area */}
                    <textarea
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        disabled={isSolved}
                        className="flex-1 w-full bg-[#0F111A] text-green-400 p-6 font-mono text-sm outline-none resize-none leading-relaxed"
                        spellCheck="false"
                    ></textarea>

                    {/* Action Bar */}
                    <div className="p-4 bg-[#111827] border-t border-gray-800 flex justify-end gap-3">
                        {isSolved ? (
                            <div className="px-6 py-2 bg-green-600 text-white font-bold rounded-lg flex items-center gap-2 cursor-default animate-in fade-in">
                                <IconCheck size={20} /> Challenge Complete!
                            </div>
                        ) : (
                            <button
                                onClick={handleSubmit}
                                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg flex items-center gap-2 transition-all hover:scale-105 active:scale-95"
                            >
                                <IconPlayerPlay size={20} /> Submit Solution
                            </button>
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
}
