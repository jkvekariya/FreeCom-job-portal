import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { IconSword, IconEye, IconRocket, IconCode, IconTrophy, IconLock, IconLockOpen, IconUser, IconEyeOff, IconCheck, IconX, IconVideo } from "@tabler/icons-react";
import { useToast } from "@/context/ToastContext";
import { useApplicants } from "@/context/ApplicantsContext";

export default function PostBattle() {
    const toast = useToast();
    const navigate = useNavigate();
    const { addApplicant } = useApplicants();
    const [activeTab, setActiveTab] = useState("create"); // 'create' | 'manage'

    // --- CREATE TAB STATE ---
    const [formData, setFormData] = useState({
        title: "",
        role: "",
        difficulty: "Medium",
        description: "",
        starterCode: "// Write your solution here..."
    });

    // --- MANAGE TAB STATE (MOCK) ---
    const [battles, setBattles] = useState([
        {
            id: 1,
            title: "Optimize Search Algorithm",
            role: "Backend Engineer",
            difficulty: "Hard",
            submissions: [
                { id: 101, alias: "Neon Ninja", score: 98, code: "function search() { ...optimized... }", status: "locked" },
                { id: 102, alias: "Cyber Samurai", score: 85, code: "function search() { ... }", status: "locked" }
            ]
        }
    ]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const [viewCode, setViewCode] = useState(null); // Submission to view

    const handleLaunch = (e) => {
        e.preventDefault();
        toast.success("Battle Launched Successfully! ⚔️");
        // Add to mock list
        setBattles([...battles, { ...formData, id: Date.now(), submissions: [] }]);
        setFormData({ title: "", role: "", difficulty: "Medium", description: "", starterCode: "// Write..." });
        setActiveTab("manage");
    };

    const handleUnlock = (battleId, subId) => {
        const updatedBattles = battles.map(b => {
            if (b.id === battleId) {
                return {
                    ...b,
                    submissions: b.submissions.map(s => s.id === subId ? { ...s, status: "interview", realName: "Alex Dev", email: "alex@example.com" } : s)
                };
            }
            return b;
        });
        setBattles(updatedBattles);

        // Add to Global Applicants Pipeline
        addApplicant({
            id: `app-battle-${subId}`,
            name: "Alex Dev", // In real app, this comes from backend
            role: "Backend Engineer", // Comes from battle role
            status: "Interview",
            avatar: "https://i.pravatar.cc/150?u=battle",
            applied: "Battle Winner 🏆"
        });

        toast.success("Profile Unlocked! Candidate moved to Interview Pipeline. 🚀");

        // Navigate after a short delay so they see the success message
        setTimeout(() => {
            navigate("/applicants");
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-[#F0F2F5] font-sans p-6 md:p-12 text-gray-800">
            <header className="max-w-6xl mx-auto mb-8 flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
                        <IconSword size={32} className="text-purple-600" /> Battle Command
                    </h1>
                    <p className="text-gray-500 mt-1">Create battles and recruit anonymous talent.</p>
                </div>

                {/* TABS */}
                <div className="bg-white p-1 rounded-lg border border-gray-200 flex">
                    <button
                        onClick={() => setActiveTab("create")}
                        className={`px-4 py-2 rounded-md font-bold text-sm transition-colors ${activeTab === "create" ? "bg-purple-100 text-purple-700" : "text-gray-500 hover:text-gray-900"}`}
                    >
                        Create Battle
                    </button>
                    <button
                        onClick={() => setActiveTab("manage")}
                        className={`px-4 py-2 rounded-md font-bold text-sm transition-colors ${activeTab === "manage" ? "bg-purple-100 text-purple-700" : "text-gray-500 hover:text-gray-900"}`}
                    >
                        Manage & Results
                    </button>
                </div>
            </header>

            {/* CODE MODAL */}
            {viewCode && (
                <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 animate-in fade-in">
                    <div className="bg-[#1e1e1e] rounded-2xl w-full max-w-4xl h-[80vh] flex flex-col shadow-2xl border border-gray-700">
                        <div className="flex justify-between items-center p-4 border-b border-gray-700">
                            <h3 className="text-white font-bold flex items-center gap-2">
                                <IconCode size={20} className="text-green-500" />
                                Solution by {viewCode.status === "locked" ? viewCode.alias : viewCode.realName}
                            </h3>
                            <button onClick={() => setViewCode(null)} className="text-gray-400 hover:text-white"><IconX size={24} /></button>
                        </div>
                        <div className="flex-1 p-6 overflow-auto font-mono text-sm text-gray-300">
                            <pre>{viewCode.code}</pre>
                        </div>
                        <div className="p-4 border-t border-gray-700 flex justify-end gap-3">
                            <button onClick={() => setViewCode(null)} className="px-4 py-2 text-gray-400 hover:text-white">Close</button>
                            {viewCode.status === "locked" && (
                                <button
                                    onClick={() => { handleUnlock(1, viewCode.id); setViewCode(null); }}
                                    className="px-6 py-2 bg-green-600 hover:bg-green-700 text-black font-bold rounded-lg flex items-center gap-2"
                                >
                                    <IconLockOpen size={18} /> Unlock & Interview
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {activeTab === "create" ? (
                /* --- CREATE TAB --- */
                <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in">
                    {/* ... FORM ... */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
                        <form onSubmit={handleLaunch} className="space-y-6">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Battle Title</label>
                                <input
                                    type="text"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    placeholder="e.g. Optimize Search Algorithm"
                                    className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-purple-500 outline-none"
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Target Role</label>
                                    <input
                                        type="text"
                                        name="role"
                                        value={formData.role}
                                        onChange={handleChange}
                                        placeholder="e.g. Backend Engineer"
                                        className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-purple-500 outline-none"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Difficulty</label>
                                    <select
                                        name="difficulty"
                                        value={formData.difficulty}
                                        onChange={handleChange}
                                        className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-purple-500 outline-none"
                                    >
                                        <option>Easy</option>
                                        <option>Medium</option>
                                        <option>Hard</option>
                                        <option>Nightmare</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Problem Description</label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    rows="5"
                                    placeholder="Explain the challenge..."
                                    className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-purple-500 outline-none resize-none"
                                    required
                                ></textarea>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Starter Code</label>
                                <div className="border border-gray-300 rounded-lg overflow-hidden">
                                    <div className="bg-gray-100 px-4 py-2 text-xs text-gray-500 font-mono border-b border-gray-300">
                                        boilerplate.js
                                    </div>
                                    <textarea
                                        name="starterCode"
                                        value={formData.starterCode}
                                        onChange={handleChange}
                                        rows="6"
                                        className="w-full p-4 font-mono text-sm bg-gray-50 outline-none resize-none"
                                    ></textarea>
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-lg shadow-lg hover:shadow-purple-500/25 transition-all flex items-center justify-center gap-2"
                            >
                                <IconRocket size={20} /> Launch Battle
                            </button>
                        </form>
                    </div>

                    {/* ... PREVIEW ... */}
                    <div className="space-y-4">
                        <h3 className="font-bold text-gray-500 uppercase tracking-widest text-xs flex items-center gap-2">
                            <IconEye size={16} /> Live Preview
                        </h3>
                        <div className="bg-[#111] border border-gray-800 rounded-2xl p-6 shadow-2xl relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
                            <div className="flex justify-between items-start mb-6 relative z-10">
                                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-lg font-bold">🏢</div>
                                <span className="px-3 py-1 bg-gray-800 text-gray-300 text-xs font-bold rounded-full border border-gray-700">{formData.difficulty}</span>
                            </div>
                            <h3 className="text-xl font-bold text-white mb-1 group-hover:text-green-400 transition-colors">{formData.title || "Your Battle Title"}</h3>
                            <div className="flex items-center gap-2 text-gray-500 text-sm mb-4"><IconCode size={16} /> Tech Corp • {formData.role || "Target Role"}</div>
                            <p className="text-gray-400 text-sm mb-6 line-clamp-3 leading-relaxed">{formData.description || "Description..."}</p>
                            <div className="flex items-center justify-between mt-auto">
                                <span className="text-xs text-gray-600 font-mono">0 Ninjas Joined</span>
                                <button className="px-4 py-2 bg-green-600 text-black font-bold rounded-lg pointer-events-none opacity-50">Enter Battle</button>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                /* --- MANAGE / RESULTS TAB --- */
                <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in">
                    {battles.map(battle => (
                        <div key={battle.id} className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
                            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                                <div>
                                    <h3 className="font-bold text-lg text-gray-900">{battle.title}</h3>
                                    <p className="text-gray-500 text-sm">{battle.role} • {battle.difficulty}</p>
                                </div>
                                <div className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-bold">
                                    {battle.submissions.length} Submissions
                                </div>
                            </div>

                            <div className="divide-y divide-gray-100">
                                {battle.submissions.length === 0 ? (
                                    <div className="p-8 text-center text-gray-400">No submissions yet. The battle has just begun! ⏳</div>
                                ) : (
                                    battle.submissions.map(sub => (
                                        <div key={sub.id} className="p-6 hover:bg-gray-50 transition-colors">
                                            <div className="flex justify-between items-start mb-4">
                                                <div className="flex items-center gap-3">
                                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white ${sub.status === "locked" ? "bg-gray-800" : "bg-green-500"}`}>
                                                        {sub.status === "locked" ? <IconEyeOff size={18} /> : <IconUser size={18} />}
                                                    </div>
                                                    <div>
                                                        <h4 className="font-bold text-gray-900 flex items-center gap-2">
                                                            {sub.status === "locked" ? sub.alias : sub.realName}
                                                            {sub.status === "interview" && <span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full">Interview Scheduled</span>}
                                                        </h4>
                                                        <p className="text-xs text-gray-500 font-mono">Score: {sub.score}/100 • {sub.status === "locked" ? "Identity Hidden" : sub.email}</p>
                                                    </div>
                                                </div>

                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() => setViewCode(sub)}
                                                        className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm font-bold hover:bg-gray-50 flex items-center gap-2"
                                                    >
                                                        <IconCode size={16} /> View Solution
                                                    </button>

                                                    {sub.status === "locked" ? (
                                                        <button
                                                            onClick={() => handleUnlock(battle.id, sub.id)}
                                                            className="px-4 py-2 bg-black text-white rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-gray-800"
                                                        >
                                                            <IconLockOpen size={16} /> Unlock & Interview
                                                        </button>
                                                    ) : (
                                                        <Link
                                                            to={`/interview/${sub.id}`}
                                                            target="_blank"
                                                            className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-green-700 shadow-md shadow-green-200"
                                                        >
                                                            <IconVideo size={16} /> Start Interview
                                                        </Link>
                                                    )}
                                                </div>
                                            </div>

                                            {/* Code Snippet Preview */}
                                            <div className="bg-gray-900 rounded-lg p-4 font-mono text-xs text-green-400 overflow-x-auto">
                                                <pre>{sub.code}</pre>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
