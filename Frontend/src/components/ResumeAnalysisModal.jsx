import { useState, useEffect } from "react";
import { IconX, IconCheck, IconAlertTriangle, IconSparkles, IconLoader2 } from "@tabler/icons-react";

export default function ResumeAnalysisModal({ isOpen, onClose, jobRequirements }) {
    const [status, setStatus] = useState("idle"); // idle, analyzing, complete
    const [score, setScore] = useState(0);

    useEffect(() => {
        if (isOpen) {
            setStatus("analyzing");
            setScore(0);

            // Mock Analysis delay
            const timer = setTimeout(() => {
                setStatus("complete");
                setScore(85); // Mock score
            }, 2500);

            return () => clearTimeout(timer);
        } else {
            setStatus("idle");
        }
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4 backdrop-blur-sm animate-fadeIn">
            <div className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl">

                {/* Header */}
                <div className="p-6 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                        <IconSparkles className="text-purple-500" />
                        AI Resume Match
                    </h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                        <IconX size={20} />
                    </button>
                </div>

                <div className="p-8 text-center">
                    {status === "analyzing" ? (
                        <div className="py-8">
                            <div className="relative w-20 h-20 mx-auto mb-6">
                                <div className="absolute inset-0 border-4 border-gray-100 dark:border-gray-700 rounded-full"></div>
                                <div className="absolute inset-0 border-4 border-purple-500 rounded-full border-t-transparent animate-spin"></div>
                                <IconSparkles className="absolute inset-0 m-auto text-purple-500 animate-pulse" size={32} />
                            </div>
                            <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Analyzing your profile...</h4>
                            <p className="text-gray-500 dark:text-gray-400">Comparing your skills with job requirements</p>
                        </div>
                    ) : (
                        <div className="animate-fadeIn">
                            {/* Score Circle */}
                            <div className="relative w-32 h-32 mx-auto mb-6 flex items-center justify-center">
                                <svg className="w-full h-full transform -rotate-90">
                                    <circle cx="64" cy="64" r="60" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-gray-100 dark:text-gray-700" />
                                    <circle cx="64" cy="64" r="60" stroke="#10B981" strokeWidth="8" fill="transparent"
                                        strokeDasharray={377}
                                        strokeDashoffset={377 - (377 * score) / 100}
                                        className="transition-all duration-1000 ease-out"
                                    />
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <span className="text-4xl font-bold text-gray-900 dark:text-white">{score}%</span>
                                    <span className="text-xs font-semibold text-green-500 uppercase">High Match</span>
                                </div>
                            </div>

                            <div className="text-left space-y-4 mb-8">
                                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-xl border border-green-100 dark:border-green-800">
                                    <h5 className="font-bold text-green-800 dark:text-green-300 text-sm mb-2 flex items-center gap-2">
                                        <IconCheck size={16} /> Matched Skills
                                    </h5>
                                    <div className="flex flex-wrap gap-2">
                                        {["Product Design", "Figma", "Prototyping"].map(skill => (
                                            <span key={skill} className="bg-white dark:bg-green-800 text-green-700 dark:text-green-200 text-xs px-2 py-1 rounded font-medium shadow-sm">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-xl border border-yellow-100 dark:border-yellow-800">
                                    <h5 className="font-bold text-yellow-800 dark:text-yellow-300 text-sm mb-2 flex items-center gap-2">
                                        <IconAlertTriangle size={16} /> Missing Keywords
                                    </h5>
                                    <div className="flex flex-wrap gap-2">
                                        {["HTML/CSS", "Leadership"].map(skill => (
                                            <span key={skill} className="bg-white dark:bg-yellow-800 text-yellow-700 dark:text-yellow-200 text-xs px-2 py-1 rounded font-medium shadow-sm">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <button onClick={onClose} className="w-full py-3 bg-[#1A75E8] text-white rounded-xl font-bold hover:bg-[#1567D3] transition-colors">
                                Apply with Confidence
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
