import { Link } from "react-router-dom";
import { MapPin, Clock, Briefcase, Bookmark, ArrowLeft } from "lucide-react";
import { useSavedJobs } from "@/context/SavedJobsContext";

export default function SavedJobs() {
    const { savedJobs, toggleSaveJob, isJobSaved } = useSavedJobs();

    return (
        <section className="bg-gray-50 min-h-screen">

            <div className="bg-white border-b border-[#eaecf0]">
                <div className="max-w-7xl mx-auto px-6 py-8">
                    <Link to="/remote-jobs" className="inline-flex items-center gap-2 text-gray-500 hover:text-blue-600 mb-4 transition-colors">
                        <ArrowLeft size={18} /> Back to Jobs
                    </Link>
                    <h1 className="text-3xl font-bold text-[#0F1137]">
                        Saved <span className="text-[#1A75E8]">Jobs</span>
                    </h1>
                    <p className="text-[#64748b] mt-2">
                        You have saved {savedJobs.length} jobs. Apply before they expire!
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-12">
                {savedJobs.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-2xl border border-gray-200 shadow-sm">
                        <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-500">
                            <Bookmark size={32} />
                        </div>
                        <h2 className="text-xl font-bold text-gray-900 mb-2">No Saved Jobs Yet</h2>
                        <p className="text-gray-500 mb-6">Start browsing and bookmark jobs you're interested in.</p>
                        <Link to="/remote-jobs">
                            <button className="bg-[#1A75E8] text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition">
                                Browse Jobs
                            </button>
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {savedJobs.map((job, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-2xl p-6 flex flex-col justify-between border border-[#eaecf0] hover:shadow-xl hover:border-[#1A75E8]/30 transition-all duration-300 group"
                            >
                                {/* TOP ROW */}
                                <div className="flex items-start justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 rounded-xl border border-[#f2f4f7] bg-white flex items-center justify-center p-2 shadow-sm group-hover:shadow-md transition-shadow">
                                            <span className="text-lg font-bold text-[#1A75E8]">{job?.companyName ? job.companyName[0] : 'C'}</span>
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-[#0F1137] group-hover:text-[#1A75E8] transition-colors">
                                                {job.title}
                                            </h3>
                                            <p className="text-sm text-[#64748b] font-medium">
                                                {job.companyName}
                                            </p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => toggleSaveJob(job)}
                                        className={`transition-colors p-2 rounded-full ${isJobSaved(job) ? "text-[#1A75E8] bg-blue-50" : "text-gray-400 hover:text-[#1A75E8] hover:bg-blue-50"}`}
                                    >
                                        <Bookmark className="h-5 w-5" fill={isJobSaved(job) ? "currentColor" : "none"} />
                                    </button>
                                </div>

                                {/* TAGS */}
                                <div className="flex flex-wrap gap-2 mb-6">
                                    <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 text-xs font-medium border border-blue-100">
                                        <Clock className="w-3 h-3 mr-1" /> {job.type || 'Full Time'}
                                    </span>
                                    {job.experience && (
                                        <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-purple-50 text-purple-700 text-xs font-medium border border-purple-100 uppercase">
                                            <Briefcase className="w-3 h-3 mr-1" /> {job.experience}
                                        </span>
                                    )}
                                </div>

                                {/* FOOTER */}
                                <div className="mt-auto pt-4 border-t border-[#f2f4f7] flex items-center justify-between">
                                    <div>
                                        <div className="flex items-center text-[#0F1137] font-bold text-lg">
                                            {job.salary ? `$${job.salary}k /yr` : 'Flexible'}
                                        </div>
                                        <div className="flex items-center text-xs text-[#64748b] mt-0.5">
                                            <MapPin className="w-3 h-3 mr-1" /> {job.location || 'Remote'}
                                        </div>
                                    </div>

                                    <Link to={`/job/${job.id}`}>
                                        <button className="bg-white border border-[#1A75E8] text-[#1A75E8] px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#1A75E8] hover:text-white transition-all shadow-sm">
                                            Apply Now
                                        </button>
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}
