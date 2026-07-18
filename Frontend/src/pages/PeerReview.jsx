import { useState } from "react";
import { IconCode, IconCheck, IconX, IconStar, IconMessageCircle, IconAward, IconArrowRight, IconGift, IconDiamond, IconCrown } from "@tabler/icons-react";
import { useToast } from "@/context/ToastContext";
import { usePremium } from "@/context/PremiumContext";
import { useKarma } from "@/context/KarmaContext";

export default function PeerReview() {
    const toast = useToast();
    const { karma, addKarma, spendKarma } = useKarma();
    const [selectedSubmission, setSelectedSubmission] = useState(null);

    // Mock Queue Data
    const submissions = [
        {
            id: 1,
            user: "Anonymous User",
            language: "JavaScript",
            difficulty: "Medium",
            title: "Implement Debounce Function",
            code: `function debounce(func, wait) {\n  let timeout;\n  return function(...args) {\n    clearTimeout(timeout);\n    timeout = setTimeout(() => func.apply(this, args), wait);\n  };\n}`,
            timeAgo: "10 mins ago"
        },
        {
            id: 2,
            user: "Anonymous User",
            language: "Python",
            difficulty: "Hard",
            title: "Binary Tree Level Order Traversal",
            code: `def levelOrder(root):\n    if not root: return []\n    res, queue = [], [root]\n    while queue:\n        level = []\n        for _ in range(len(queue)):\n            node = queue.pop(0)\n            level.append(node.val)\n            if node.left: queue.append(node.left)\n            if node.right: queue.append(node.right)\n        res.append(level)\n    return res`,
            timeAgo: "25 mins ago"
        },
        {
            id: 3,
            user: "Anonymous User",
            language: "React",
            difficulty: "Easy",
            title: "Counter Component",
            code: `export default function Counter() {\n  const [count, setCount] = useState(0);\n  return (\n    <button onClick={() => setCount(c => c + 1)}>\n      Count: {count}\n    </button>\n  );\n}`,
            timeAgo: "1 hour ago"
        }
    ];

    const { upgradeToPremium } = usePremium();
    const [showRedeemModal, setShowRedeemModal] = useState(false);

    const handleSubmitReview = (e) => {
        e.preventDefault();
        addKarma(50, "Review Submitted! 🎖️");
        setSelectedSubmission(null);
    };

    const handleRedeem = () => {
        if (spendKarma(1000)) {
            upgradeToPremium();
            toast.success("Redemption Successful! You are now Premium. 💎");
            setShowRedeemModal(false);
        } else {
            toast.error("Insufficient Karma! Keep reviewing.");
        }
    };

    return (
        <div className="min-h-screen bg-[#F0F2F5] font-sans p-6 md:p-12 text-gray-800">

            <header className="max-w-6xl mx-auto flex justify-between items-center mb-10">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
                        <IconMessageCircle size={32} className="text-purple-600" /> Peer Review
                    </h1>
                    <p className="text-gray-500 mt-1">Review code from other developers to earn Karma and badges.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => setShowRedeemModal(true)}
                        className="bg-white px-4 py-2 rounded-full shadow-sm border border-gray-200 flex items-center gap-2 hover:bg-gray-50 transition-colors text-sm font-bold text-gray-700"
                    >
                        <IconGift size={18} className="text-purple-600" /> Redeem
                    </button>
                    <div className="bg-white px-5 py-2 rounded-full shadow-sm border border-gray-200 flex items-center gap-2">
                        <IconAward size={24} className="text-yellow-500" />
                        <span className="font-bold text-lg text-gray-900">{karma} Karma</span>
                    </div>
                </div>
            </header>

            {/* REDEMPTION MODAL */}
            {showRedeemModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-in fade-in">
                    <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl relative">
                        <button onClick={() => setShowRedeemModal(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
                            <IconX size={20} />
                        </button>

                        <div className="text-center mb-6">
                            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4 text-purple-600">
                                <IconDiamond size={32} />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900">Karma Store</h2>
                            <p className="text-gray-500 mt-2">Exchange your hard-earned Karma for exclusive perks.</p>
                        </div>

                        <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 mb-6 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="bg-yellow-100 p-2 rounded-lg text-yellow-600"><IconCrown size={20} /></div> {/* IconCrown is not imported, using IconDiamond instead for safety or need import */}
                                <div>
                                    <p className="font-bold text-gray-900">7 Days Premium</p>
                                    <p className="text-xs text-gray-500">Unlocks everything</p>
                                </div>
                            </div>
                            <div className="font-bold text-purple-600">1,000 Karma</div>
                        </div>

                        <button
                            onClick={handleRedeem}
                            disabled={karma < 1000}
                            className={`w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all
                                ${karma >= 1000 ? "bg-purple-600 hover:bg-purple-700 text-white shadow-lg hover:shadow-purple-500/25" : "bg-gray-200 text-gray-400 cursor-not-allowed"}`}
                        >
                            {karma >= 1000 ? "Redeem Now" : "Need more Karma"}
                        </button>
                    </div>
                </div>
            )}

            {!selectedSubmission ? (
                /* --- DASHBOARD VIEW --- */
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-xl font-bold text-gray-900 mb-6 border-b border-gray-200 pb-2">Review Queue ({submissions.length})</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {submissions.map(sub => (
                            <div key={sub.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-all cursor-pointer group" onClick={() => setSelectedSubmission(sub)}>
                                <div className="flex justify-between items-start mb-4">
                                    <span className="px-2 py-1 bg-purple-50 text-purple-600 text-xs font-bold rounded uppercase">{sub.language}</span>
                                    <span className="text-xs text-gray-400">{sub.timeAgo}</span>
                                </div>
                                <h3 className="font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">{sub.title}</h3>
                                <p className="text-sm text-gray-500 mb-6 line-clamp-2 font-mono bg-gray-50 p-2 rounded border border-gray-100">
                                    {sub.code}
                                </p>
                                <button className="w-full py-2 bg-gray-900 text-white rounded-lg font-medium text-sm flex items-center justify-center gap-2 group-hover:bg-purple-600 transition-colors">
                                    Review Now <IconArrowRight size={16} />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            ) : (
                /* --- REVIEW MODAL VIEW --- */
                <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4">

                    {/* LEFT: CODE */}
                    <div className="lg:col-span-2 space-y-4">
                        <button onClick={() => setSelectedSubmission(null)} className="text-sm text-gray-500 hover:text-gray-900 flex items-center gap-1 mb-2">
                            ← Back to Queue
                        </button>
                        <div className="bg-[#1E1E1E] rounded-xl overflow-hidden shadow-xl border border-gray-800">
                            <div className="bg-[#252526] px-4 py-3 flex justify-between items-center border-b border-gray-700">
                                <span className="text-gray-300 font-mono text-sm font-bold">{selectedSubmission.title}</span>
                                <span className="text-xs text-gray-500">{selectedSubmission.language}</span>
                            </div>
                            <pre className="p-6 text-gray-300 font-mono text-sm leading-relaxed overflow-x-auto">
                                <code>{selectedSubmission.code}</code>
                            </pre>
                        </div>
                    </div>

                    {/* RIGHT: RATING FORM */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 sticky top-6">
                            <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
                                <IconStar size={20} className="text-yellow-500" /> Rate this Solution
                            </h3>

                            <form onSubmit={handleSubmitReview} className="space-y-6">
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Readability (1-5)</label>
                                    <input type="range" min="1" max="5" defaultValue="3" className="w-full accent-purple-600" />
                                    <div className="flex justify-between text-xs text-gray-400 mt-1">
                                        <span>Messy</span>
                                        <span>Clean</span>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Efficiency (1-5)</label>
                                    <input type="range" min="1" max="5" defaultValue="3" className="w-full accent-purple-600" />
                                    <div className="flex justify-between text-xs text-gray-400 mt-1">
                                        <span>Slow</span>
                                        <span>Optimal</span>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Feedback</label>
                                    <textarea
                                        rows="4"
                                        className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-purple-500 outline-none resize-none"
                                        placeholder="Help them improve..."
                                    ></textarea>
                                </div>

                                <div className="flex gap-3 pt-2">
                                    <button type="button" onClick={() => setSelectedSubmission(null)} className="flex-1 py-2.5 border border-gray-200 text-gray-600 font-bold rounded-lg hover:bg-gray-50 transition-colors text-sm">
                                        Skip
                                    </button>
                                    <button type="submit" className="flex-1 py-2.5 bg-purple-600 text-white font-bold rounded-lg hover:bg-purple-700 transition-colors text-sm shadow-md hover:shadow-lg flex items-center justify-center gap-2">
                                        Submit <IconCheck size={16} />
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>

                </div>
            )}

        </div>
    );
}
