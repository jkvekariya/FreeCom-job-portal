import { useState } from "react";
import { IconSword, IconEyeOff, IconCode, IconBuilding, IconLock, IconArrowRight, IconCheck } from "@tabler/icons-react";
import { useToast } from "@/context/ToastContext";
import { useKarma } from "@/context/KarmaContext";

export default function BlindBattles() {
    const toast = useToast();
    const { addKarma } = useKarma();
    const [activeBattle, setActiveBattle] = useState(null);
    const [code, setCode] = useState("// Show us what you can do...\n");

    const battles = [
        {
            id: 1,
            company: "Google",
            role: "Backend Engineer",
            logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/1200px-Google_%22G%22_logo.svg.png",
            title: "Optimize Data Aggregation",
            difficulty: "Hard",
            participants: 1240,
            description: "We are processing 1M records/sec. Write a function to aggregate user sessions by timestamp efficiently. Memory limit: 512MB."
        },
        {
            id: 2,
            company: "Netflix",
            role: "UI Engineer",
            logo: "https://upload.wikimedia.org/wikipedia/commons/7/7a/Logonetflix.png",
            title: "Responsive Video Grid",
            difficulty: "Medium",
            participants: 850,
            description: "Build a responsive grid component that handles variable aspect ratios without layout shift."
        },
        {
            id: 3,
            company: "Spotify",
            role: "Algorithm Engineer",
            logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Spotify_icon.svg/1982px-Spotify_icon.svg.png",
            title: "Shuffle Logic",
            difficulty: "Medium",
            participants: 2100,
            description: "Implement a shuffle algorithm that prevents the same artist from playing twice in a row."
        }
    ];

    const handleSubmit = () => {
        toast.success("Solution Submitted Anonymously! 🕵️‍♂️");
        addKarma(50, "Battle Entered! ⚔️");
        setActiveBattle(null);
    };

    return (
        <div className="min-h-screen bg-[#0A0A0A] text-gray-200 font-sans p-6 md:p-12 relative overflow-hidden">

            {/* Background Effects */}
            <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-green-900/10 to-transparent pointer-events-none"></div>

            <header className="max-w-6xl mx-auto mb-12 relative z-10">
                <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-green-500/10 rounded-lg text-green-500">
                        <IconEyeOff size={32} />
                    </div>
                    <span className="text-green-500 font-mono text-sm tracking-widest uppercase">Anonymous Mode</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
                    Blind Resume Battles <span className="text-green-500">.</span>
                </h1>
                <p className="text-gray-400 max-w-2xl text-lg">
                    No Names. No Degrees. Just Code.
                    <br />
                    Prove your skills to top companies anonymously. If they like your code, they unlock your profile.
                </p>
            </header>

            {!activeBattle ? (
                /* --- BATTLE LIST --- */
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
                    {battles.map(battle => (
                        <div key={battle.id} className="bg-[#111] border border-gray-800 rounded-2xl p-6 hover:border-green-500/50 hover:shadow-[0_0_20px_rgba(34,197,94,0.1)] transition-all group">
                            <div className="flex justify-between items-start mb-6">
                                <img src={battle.logo} alt={battle.company} className="w-10 h-10 rounded-full object-contain bg-white p-1" />
                                <span className="px-3 py-1 bg-gray-800 text-gray-300 text-xs font-bold rounded-full border border-gray-700">
                                    {battle.difficulty}
                                </span>
                            </div>
                            <h3 className="text-xl font-bold text-white mb-1 group-hover:text-green-400 transition-colors">{battle.title}</h3>
                            <div className="flex items-center gap-2 text-gray-500 text-sm mb-4">
                                <IconBuilding size={16} /> {battle.company} • {battle.role}
                            </div>
                            <p className="text-gray-400 text-sm mb-6 line-clamp-2 leading-relaxed">
                                {battle.description}
                            </p>
                            <div className="flex items-center justify-between mt-auto">
                                <span className="text-xs text-gray-600 font-mono">{battle.participants} Ninjas Joined</span>
                                <button
                                    onClick={() => setActiveBattle(battle)}
                                    className="px-4 py-2 bg-green-600 hover:bg-green-500 text-black font-bold rounded-lg flex items-center gap-2 transition-transform active:scale-95"
                                >
                                    Enter Battle <IconArrowRight size={16} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                /* --- BATTLE ARENA (EDITOR) --- */
                <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 h-[70vh] animate-in fade-in zoom-in-95 duration-300">

                    {/* LEFT: BRIEF */}
                    <div className="bg-[#111] border border-gray-800 rounded-2xl p-8 flex flex-col">
                        <button onClick={() => setActiveBattle(null)} className="text-gray-500 hover:text-white flex items-center gap-2 mb-6 transition-colors">
                            ← Retreat
                        </button>
                        <div className="flex items-center gap-4 mb-6">
                            <img src={activeBattle.logo} className="w-12 h-12 bg-white rounded-full p-2 object-contain" />
                            <div>
                                <h2 className="text-2xl font-bold text-white">{activeBattle.title}</h2>
                                <p className="text-green-500 font-mono text-sm">{activeBattle.company} Protocol</p>
                            </div>
                        </div>
                        <div className="prose prose-invert prose-green">
                            <h3 className="text-gray-300 uppercase tracking-widest text-xs font-bold mb-4">Mission Brief</h3>
                            <p className="text-gray-400 leading-relaxed text-lg">
                                {activeBattle.description}
                            </p>
                        </div>
                        <div className="mt-auto pt-6 border-t border-gray-800">
                            <div className="flex items-center gap-2 text-yellow-500 bg-yellow-500/10 p-3 rounded-lg border border-yellow-500/20">
                                <IconLock size={20} />
                                <span className="text-sm font-bold">Your Identity is Hidden. Only your code will be sent.</span>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT: EDITOR */}
                    <div className="bg-[#0f0f0f] border border-gray-800 rounded-2xl flex flex-col overflow-hidden shadow-2xl relative">
                        <div className="bg-[#1a1a1a] px-4 py-3 border-b border-gray-800 flex justify-between items-center">
                            <div className="flex gap-2">
                                <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                                <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                            </div>
                            <span className="font-mono text-xs text-gray-500">solution.js</span>
                        </div>
                        <textarea
                            value={code}
                            onChange={(e) => setCode(e.target.value)}
                            className="flex-1 bg-[#0A0A0A] text-green-400 p-6 font-mono text-sm resize-none outline-none"
                            spellCheck="false"
                        ></textarea>
                        <div className="p-4 bg-[#1a1a1a] border-t border-gray-800 flex justify-end">
                            <button
                                onClick={handleSubmit}
                                className="px-6 py-3 bg-white text-black font-bold rounded-lg hover:bg-gray-200 flex items-center gap-2 transition-colors shadow-lg shadow-white/10"
                            >
                                <IconSword size={20} /> Submit Solution
                            </button>
                        </div>
                    </div>

                </div>
            )}
        </div>
    );
}
