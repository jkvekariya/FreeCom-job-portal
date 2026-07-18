import { useState } from "react";
import {
    IconPlus, IconList, IconUsers, IconSettings, IconArrowLeft, IconMail, IconPhone,
    IconMapPin, IconDownload, IconSchool, IconBriefcase, IconCalendarEvent, IconCheck, IconX, IconMessage, IconVideo, IconCalendar
} from "@tabler/icons-react";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect } from "react";
import { useApplicants } from "@/context/ApplicantsContext"; // Keeping for the `updateApplicantStatus` if needed, or remove later
import { useToast } from "@/context/ToastContext";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

export default function ApplicantDetails() {
    const navigate = useNavigate();
    const userSession = JSON.parse(localStorage.getItem("user"));
    const currentId = userSession?.id;

    const { id } = useParams();
    const [scheduleModalOpen, setScheduleModalOpen] = useState(false);
    const [offerModalOpen, setOfferModalOpen] = useState(false);
    const [interviewType, setInterviewType] = useState("frecom"); // frecom | external

    // Reconstruct full ID
    const safeId = id.startsWith('app-') ? id.replace('app-', '') : id;
    const toast = useToast();

    const [applicant, setApplicant] = useState(null);
    const [loading, setLoading] = useState(true);
    const [cultureData, setCultureData] = useState([]);
    const [internalNotes, setInternalNotes] = useState("");

    useEffect(() => {
        const fetchApplicant = async () => {
            try {
                const res = await fetch(`http://localhost:4000/api/applications/${safeId}`);
                if (res.ok) {
                    const data = await res.json();

                    // Map Real Database Data to UI Format
                    setApplicant({
                        ...data,
                        name: data.user?.userName || "Applicant",
                        email: data.user?.email || "N/A",
                        phone: data.phone || data.user?.phone || 'No phone provided',
                        role: data.job?.title || "Candidate",
                        jobType: data.job?.type || "Full-Time",
                        about: data.user?.position ? `${data.user.position} ${data.user.currentCompany ? `at ${data.user.currentCompany}` : ''}. Skilled in: ${data.user.programmingLanguages || 'Various technologies'}.` : "Applicant profile derived from application.",
                        experience: [
                            { role: "Total Experience", company: "", duration: "", description: `${data.experience} Years` }
                        ],
                        education: [
                            { degree: data.education || "Not specified", school: "", year: "" }
                        ],
                        resumeUrl: data.resumeUrl ? `http://localhost:4000${data.resumeUrl}` : "#",
                        resumeName: data.resumeName || "Resume.pdf",
                    });

                    setInternalNotes(data.notes || "");

                    // Calculate Culture Fit
                    const expYears = parseInt(data.experience) || 0;

                    // Technical Matching
                    const jobSkills = data.job?.skills ? data.job.skills.toLowerCase() : "";
                    const userSkills = data.user?.programmingLanguages ? data.user.programmingLanguages.toLowerCase() : "";
                    // Split user skills by comma or space to handle different formats
                    const userSkillsArray = userSkills.split(/[, ]+/).filter(Boolean);
                    const skillsMatchCount = userSkillsArray.filter(s => jobSkills.includes(s)).length;
                    // Base score of 60, plus 20 for every skill matched, capping at 150
                    const technicalScore = Math.min(150, 60 + (skillsMatchCount * 20));

                    // Soft Skills via Keyword Analysis
                    // Combine all available user text to scan for keywords
                    const scanText = `${data.user?.position || ""} ${data.user?.currentCompany || ""} ${data.education || ""}`.toLowerCase();
                    const hasLeadership = /lead|manage|head|director|senior|principal/i.test(scanText) || expYears >= 4;
                    const hasTeamwork = /team|collaborate|agile|scrum|group/i.test(scanText) || expYears >= 1;

                    setCultureData([
                        { subject: 'Communication', A: Math.min(150, 90 + (expYears * 10)), fullMark: 150 },
                        { subject: 'Technical', A: technicalScore, fullMark: 150 },
                        { subject: 'Leadership', A: hasLeadership ? 135 : 85, fullMark: 150 },
                        { subject: 'Creativity', A: Math.min(150, 100 + (skillsMatchCount * 10)), fullMark: 150 },
                        { subject: 'Teamwork', A: hasTeamwork ? 140 : 95, fullMark: 150 },
                        { subject: 'Problem Solving', A: Math.min(150, 85 + (expYears * 12) + (skillsMatchCount * 5)), fullMark: 150 },
                    ]);
                }
            } catch (error) {
                console.error("Failed to load applicant:", error);
                toast.error("Could not load applicant details.");
            } finally {
                setLoading(false);
            }
        };

        if (safeId) fetchApplicant();
    }, [safeId]);

    if (loading) return <div className="p-10 text-center text-gray-500">Loading applicant details...</div>;
    if (!applicant) return <div className="p-10 text-center">Applicant Not Found</div>;

    const changeStatus = async (newStatus, message, isError = false, extraData = {}) => {
        try {
            const res = await fetch(`http://localhost:4000/api/applications/status/${safeId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus, ...extraData })
            });
            if (res.ok) {
                if (isError) toast.error(message);
                else toast.success(message);
                navigate("/applicants");
            } else {
                toast.error("Failed to update status.");
            }
        } catch (error) {
            console.error("Error updating status:", error);
            toast.error("Network error. Could not update status.");
        }
    };

    const handleShortlist = () => {
        changeStatus("Review", `${applicant.name} has been shortlisted for screening.`);
    };

    const handleReject = () => {
        changeStatus("Rejected", `${applicant.name} has been rejected.`, true);
    };

    // Interview Logic
    const handleScheduleInterview = () => setScheduleModalOpen(true);

    const confirmSchedule = (e) => {
        e.preventDefault();

        // Extract Data off the modal form
        const interviewDate = e.target.elements[1].value;
        const interviewTime = e.target.elements[2].value;
        // The URL input is the 5th element in the form index (0=name, 1=date, 2=time, 3=frecom-btn, 4=ext-btn, 5=url, 6=submit)
        const interviewLink = e.target.elements[5].value;

        setScheduleModalOpen(false);
        changeStatus("Interview", `Interview scheduled for ${applicant.name}.`, false, { interviewDate, interviewTime, interviewLink });
    };

    // Offer Logic
    const handleExtendOffer = () => setOfferModalOpen(true);

    const confirmHiring = async (e) => {
        e.preventDefault();

        // 1. Construct Email Content
        const subject = encodeURIComponent(`Job Offer: ${applicant.role} at FreCom`);
        const body = encodeURIComponent(e.target.elements[2].value); // Getting text from textarea

        // 2. Trigger Mail Client (Real Email Action)
        window.location.href = `mailto:${applicant.email}?subject=${subject}&body=${body}`;

        // 3. Update status to 'Hired' & Notify
        setOfferModalOpen(false);
        changeStatus("Hired", `Offer drafted! Check your email client.`);
    };


    const sidebarItems = [
        { icon: <IconPlus size={20} />, label: "Post a Job", path: "/post-job", active: false },
        { icon: <IconList size={20} />, label: "Manage Jobs", path: "/manage-jobs", active: false },
        { icon: <IconUsers size={20} />, label: "Applicants", path: "/applicants", active: true },
        { icon: <IconMessage size={20} />, label: "Messages", path: "/messages", active: false },
        { icon: <IconSettings size={20} />, label: "Settings", path: "/settings", active: false },
    ];

    return (
        <div className="min-h-screen bg-[#F0F2F5] flex font-sans">
            {/* ... Sidebar & Main Content (Kept same struct) ... */}

            {/* 🔹 SIDEBAR */}
            <aside className="w-80 bg-white border-r border-[#E5E7EB] px-6 py-8 hidden md:block sticky top-0 h-screen overflow-y-auto">
                <div className="flex items-center justify-center lg:justify-start lg:px-8 mb-12">
                    <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-200">
                        {userSession?.name?.charAt(0) || "C"}
                    </div>
                    <h1 className="hidden lg:block ml-4 text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 tracking-tight">{userSession?.name || "Company Dashboard"}</h1>
                </div>                <nav className="space-y-2">
                    {sidebarItems.map((item, index) => (
                        <button key={index} onClick={() => navigate(item.path)} className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl text-[15px] font-medium transition-all duration-200 group ${item.active ? "bg-[#EFF6FF] text-[#2563EB]" : "text-[#4B5563] hover:bg-[#F3F4F6] hover:text-[#1F2937]"}`}>
                            <span className={item.active ? "text-[#2563EB]" : "text-[#9CA3AF] group-hover:text-[#1F2937]"}>{item.icon}</span>
                            {item.label}
                        </button>
                    ))}
                </nav>
            </aside>

            {/* 🔹 MAIN CONTENT */}
            <main className="flex-1 max-w-5xl mx-auto px-8 py-10">
                <button onClick={() => navigate("/applicants")} className="mb-6 flex items-center gap-2 text-[#6B7280] hover:text-[#111827] transition-colors font-medium">
                    <IconArrowLeft size={20} /> Back to Applicants
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* LEFT COLUMN */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Header Card */}
                        <div className="bg-white rounded-2xl shadow-sm border border-[#E5E7EB] p-8">
                            <div className="flex items-start gap-6">
                                <div className="w-24 h-24 rounded-full bg-[#E5E7EB] flex items-center justify-center text-4xl flex-shrink-0">
                                    {applicant.avatar ? <img src={applicant.avatar} className="rounded-full w-full h-full object-cover" /> : "👤"}
                                </div>
                                <div className="flex-1">
                                    <h1 className="text-2xl font-bold text-[#111827]">{applicant.name}</h1>
                                    <p className="text-[#2563EB] font-medium text-lg mt-1">{applicant.role}</p>
                                    <div className="mt-4 flex flex-wrap gap-4 text-sm text-[#4B5563]">
                                        <div className="flex items-center gap-2"><IconMail size={16} className="text-[#9CA3AF]" /> {applicant.email}</div>
                                        <div className="flex items-center gap-2"><IconPhone size={16} className="text-[#9CA3AF]" /> {applicant.phone}</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Pipeline Status Banner */}
                        <div className="bg-white rounded-2xl shadow-sm border border-[#E5E7EB] p-6 flex items-center justify-between overflow-x-auto">
                            <div className="flex items-center gap-3 min-w-max">
                                <div className={`w-3 h-3 rounded-full ${applicant.status === 'New' ? 'bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.6)]' : 'bg-gray-300'}`}></div>
                                <span className={applicant.status === 'New' ? 'font-bold text-[#111827]' : 'text-[#6B7280] font-medium'}>Applied</span>
                                <div className={`w-10 h-[2px] ${['Review', 'Interview', 'Hired'].includes(applicant.status) ? 'bg-green-400' : 'bg-gray-200'}`}></div>

                                <div className={`w-3 h-3 rounded-full ${applicant.status === 'Review' ? 'bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.6)]' : (['Interview', 'Hired'].includes(applicant.status) ? 'bg-gray-300' : 'bg-gray-200')}`}></div>
                                <span className={applicant.status === 'Review' ? 'font-bold text-[#111827]' : 'text-[#6B7280] font-medium'}>Screening</span>
                                <div className={`w-10 h-[2px] ${['Interview', 'Hired'].includes(applicant.status) ? 'bg-green-400' : 'bg-gray-200'}`}></div>

                                <div className={`w-3 h-3 rounded-full ${applicant.status === 'Interview' ? 'bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.6)]' : (applicant.status === 'Hired' ? 'bg-gray-300' : 'bg-gray-200')}`}></div>
                                <span className={applicant.status === 'Interview' ? 'font-bold text-[#111827]' : 'text-[#6B7280] font-medium'}>Interview</span>
                                <div className={`w-10 h-[2px] ${applicant.status === 'Hired' ? 'bg-green-400' : 'bg-gray-200'}`}></div>

                                <div className={`w-3 h-3 rounded-full ${applicant.status === 'Hired' ? 'bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.6)]' : (applicant.status === 'Rejected' ? 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.6)]' : 'bg-gray-200')}`}></div>
                                <span className={['Hired', 'Rejected'].includes(applicant.status) ? 'font-bold text-[#111827]' : 'text-[#6B7280] font-medium'}>
                                    {applicant.status === 'Rejected' ? 'Rejected' : 'Hired'}
                                </span>
                            </div>
                        </div>

                        {/* Internal Review Notes - Only visible in Screening & Beyond */}
                        {applicant.status !== "New" && applicant.status !== "Rejected" && (
                            <div className="bg-white rounded-2xl shadow-sm border border-[#E5E7EB] p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <h3 className="text-lg font-bold text-[#111827] mb-2 flex items-center gap-2">
                                    <IconCheck size={20} className="text-[#2563EB]" />
                                    Screening & Evaluation Notes (Internal)
                                </h3>
                                <p className="text-[#4B5563] text-sm mb-4">
                                    Candidate has passed initial filtering. Use this section to log recruiter screening notes and observations.
                                </p>
                                <textarea
                                    value={internalNotes}
                                    onChange={(e) => setInternalNotes(e.target.value)}
                                    className="w-full bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl p-4 text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 resize-none min-h-[120px]"
                                    placeholder="e.g. Spoke with candidate on Tuesday, strong communication skills. Salary expectations align with budget..."
                                ></textarea>
                                <div className="mt-4 flex justify-end">
                                    <button
                                        onClick={async () => {
                                            try {
                                                const res = await fetch(`http://localhost:4000/api/applications/notes/${safeId}`, {
                                                    method: 'PUT',
                                                    headers: { 'Content-Type': 'application/json' },
                                                    body: JSON.stringify({ notes: internalNotes })
                                                });
                                                if (res.ok) toast.success("Notes saved securely.");
                                                else toast.error("Failed to save notes.");
                                            } catch (err) {
                                                toast.error("Network error saving notes.");
                                            }
                                        }}
                                        className="px-5 py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-bold rounded-xl transition-colors shadow-sm"
                                    >
                                        Save Notes
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* About */}
                        <div className="bg-white rounded-2xl shadow-sm border border-[#E5E7EB] p-8">
                            <h3 className="text-lg font-bold text-[#111827] mb-4">About Candidate</h3>
                            <p className="text-[#4B5563] leading-relaxed mb-8">{applicant.about}</p>

                            {/* CULTURE FIT RADAR CHART */}
                            <h3 className="text-lg font-bold text-[#111827] mb-4">Culture Fit Analysis</h3>
                            <div className="w-full h-[300px] mb-8 bg-gray-50 rounded-xl border border-gray-100 p-4">
                                <ResponsiveContainer width="100%" height="100%">
                                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={cultureData}>
                                        <PolarGrid />
                                        <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12 }} />
                                        <PolarRadiusAxis angle={30} domain={[0, 150]} className="hidden" />
                                        <Radar
                                            name="Candidate Score"
                                            dataKey="A"
                                            stroke="#8884d8"
                                            strokeWidth={2}
                                            fill="#8884d8"
                                            fillOpacity={0.6}
                                        />
                                    </RadarChart>
                                </ResponsiveContainer>
                            </div>

                            <h3 className="text-lg font-bold text-[#111827] mb-4">Resume</h3>
                            <div className="flex items-center justify-between p-4 bg-[#F9FAFB] rounded-xl border border-[#E5E7EB]">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center text-red-600 font-bold text-xs">PDF</div>
                                    <div>
                                        <div className="font-medium text-[#111827] w-48 truncate">{applicant.resumeName}</div>
                                        <div className="text-xs text-[#6B7280]">Real Resume</div>
                                    </div>
                                </div>
                                <a
                                    href={applicant.resumeUrl}
                                    download={applicant.resumeName}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="p-2 bg-white rounded-lg transition-colors border border-gray-200 hover:border-[#E5E7EB] hover:shadow-sm text-[#4B5563] inline-block"
                                >
                                    <IconDownload size={20} />
                                </a>
                            </div>
                        </div>

                        {/* Experience */}
                        <div className="bg-white rounded-2xl shadow-sm border border-[#E5E7EB] p-8">
                            <h3 className="text-lg font-bold text-[#111827] mb-6">Experience</h3>
                            <div className="space-y-8">
                                {applicant.experience.map((exp, i) => (
                                    <div key={i} className="flex gap-4">
                                        <div className="mt-1"><div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600"><IconBriefcase size={20} /></div></div>
                                        <div>
                                            <div className="font-bold text-[#111827] text-lg">{exp.role}</div>
                                            <div className="text-[#4B5563] font-medium">{exp.company}</div>
                                            <div className="text-sm text-[#9CA3AF] mt-1 mb-2">{exp.duration}</div>
                                            <p className="text-[#4B5563] text-sm leading-relaxed">{exp.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* RIGHT COLUMN - Actions */}
                    <div className="space-y-6">
                        <div className="bg-white rounded-2xl shadow-sm border border-[#E5E7EB] p-6  top-24">
                            <h3 className="text-lg font-bold text-[#111827] mb-4">Actions</h3>
                            <div className="space-y-3">
                                {applicant.status === "New" && (
                                    <button onClick={handleShortlist} className="w-full py-3 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-xl font-medium transition-colors flex items-center justify-center gap-2">
                                        <IconCheck size={20} /> Shortlist for Screening
                                    </button>
                                )}
                                {applicant.status === "Review" && (
                                    <button onClick={handleScheduleInterview} className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-medium transition-colors flex items-center justify-center gap-2">
                                        <IconCalendarEvent size={20} /> Schedule Interview
                                    </button>
                                )}
                                {applicant.status === "Interview" && (
                                    <>
                                        <button
                                            onClick={() => {
                                                if (applicant.interviewLink) {
                                                    window.open(applicant.interviewLink, "_blank");
                                                } else {
                                                    navigate(`/interview/${safeId}`);
                                                }
                                            }}
                                            className="w-full py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl font-medium transition-colors flex items-center justify-center gap-2 animate-pulse"
                                        >
                                            <IconVideo size={20} /> Join Live Interview
                                        </button>
                                        <button onClick={handleExtendOffer} className="w-full py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl font-medium transition-colors flex items-center justify-center gap-2">
                                            <IconCheck size={20} /> Extend Offer
                                        </button>
                                    </>
                                )}
                                <button onClick={() => navigate("/messages", { state: { activeUserId: applicant.user?.id || applicant.userId, activeUserName: applicant.name, activeUserRole: applicant.role } })} className="w-full py-3 bg-white border border-[#E5E7EB] hover:bg-gray-50 text-[#374151] rounded-xl font-medium transition-colors flex items-center justify-center gap-2">
                                    <IconMail size={20} /> Send Message
                                </button>
                            </div>
                            <hr className="my-6 border-[#E5E7EB]" />
                            <div className="grid grid-cols-1 gap-3">
                                {applicant.status !== "Rejected" && (
                                    <button onClick={handleReject} className="py-3 bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 rounded-xl font-medium transition-colors flex items-center justify-center gap-2">
                                        <IconX size={18} /> Reject Candidate
                                    </button>
                                )}
                            </div>
                        </div>
                        {/* Job Info */}
                        <div className="bg-white rounded-2xl shadow-sm border border-[#E5E7EB] p-6">
                            <h3 className="text-sm font-bold text-[#6B7280] uppercase tracking-wider mb-4">Applied For</h3>
                            <div className="font-bold text-[#111827] text-lg mb-1">{applicant.role}</div>
                            <div className="text-[#2563EB] font-medium text-sm mb-4">{applicant.jobType}</div>
                            {/* ... applied details ... */}
                        </div>
                    </div>
                </div>
            </main>

            {/* SCHEDULE INTERVIEW MODAL */}
            {scheduleModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setScheduleModalOpen(false)}></div>
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-md relative z-10 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                        <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center">
                            <h3 className="text-lg font-bold text-gray-900">Schedule Interview</h3>
                            <button onClick={() => setScheduleModalOpen(false)} className="text-gray-400 hover:text-gray-600"><IconX size={20} /></button>
                        </div>
                        <form onSubmit={confirmSchedule} className="p-6 space-y-4">
                            <div><label className="block text-sm font-medium text-gray-700 mb-1">Candidate</label><input type="text" value={applicant.name} disabled className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-gray-500" /></div>
                            <div className="grid grid-cols-2 gap-4">
                                <div><label className="block text-sm font-medium text-gray-700 mb-1">Date</label><input type="date" required className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 outline-none" /></div>
                                <div><label className="block text-sm font-medium text-gray-700 mb-1">Time</label><input type="time" required className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 outline-none" /></div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Interview Location</label>
                                <div className="flex gap-2 mb-3">
                                    {/* <button
                                        type="button"
                                        onClick={() => setInterviewType("frecom")}
                                        className={`flex-1 py-2 px-3 rounded-lg border text-sm font-medium flex items-center justify-center gap-2 transition-all ${interviewType === "frecom" ? "bg-purple-50 border-purple-500 text-purple-700 ring-1 ring-purple-500" : "bg-white border-gray-200 text-gray-600 hover:bg-gray-50"}`}
                                    >
                                        <IconVideo size={18} /> FreCom Live
                                    </button> */}
                                    <button
                                        type="button"
                                        onClick={() => setInterviewType("external")}
                                        className={`flex-1 py-2 px-3 rounded-lg border text-sm font-medium flex items-center justify-center gap-2 transition-all ${interviewType === "external" ? "bg-purple-50 border-purple-500 text-purple-700 ring-1 ring-purple-500" : "bg-white border-gray-200 text-gray-600 hover:bg-gray-50"}`}
                                    >
                                        <IconCalendar size={18} /> External Link
                                    </button>
                                </div>
                                <div className="relative">
                                    <IconVideo className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                    <input
                                        type="url"
                                        placeholder="https://meet.google.com/..."
                                        required
                                        defaultValue={interviewType === "frecom" ? `${window.location.origin}/interview/${safeId}` : ""}
                                        key={interviewType} // Force re-render on type change
                                        readOnly={interviewType === "frecom"}
                                        className={`w-full pl-10 pr-4 py-2 border rounded-lg outline-none transition-colors ${interviewType === "frecom" ? "bg-gray-50 border-gray-200 text-gray-500 cursor-not-allowed" : "border-gray-200 focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500"}`}
                                    />
                                </div>
                            </div>
                            <div className="pt-4">
                                <button type="submit" className="w-full py-2.5 bg-purple-600 text-white font-bold rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center gap-2"><IconCalendar size={20} /> Schedule Interview</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* EXTEND OFFER MODAL */}
            {offerModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setOfferModalOpen(false)}></div>
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg relative z-10 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                        <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center">
                            <h3 className="text-lg font-bold text-gray-900">Extend Job Offer</h3>
                            <button onClick={() => setOfferModalOpen(false)} className="text-gray-400 hover:text-gray-600"><IconX size={20} /></button>
                        </div>
                        <form onSubmit={confirmHiring} className="p-6 space-y-4">
                            <div className="p-4 bg-green-50 text-green-700 rounded-lg text-sm border border-green-200">
                                <strong>Tip:</strong> This will mark the candidate as <b>Hired</b> and remove them from the active pipeline board.
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div><label className="block text-sm font-medium text-gray-700 mb-1">Salary Offer (Annual)</label><input type="txt" placeholder="$120,000" required className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none" /></div>
                                <div><label className="block text-sm font-medium text-gray-700 mb-1">Joining Date</label><input type="date" required className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none" /></div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Offer Letter / Message</label>
                                <textarea rows="3" defaultValue={`Dear ${applicant.name},\n\nWe are delighted to offer you the position of ${applicant.role}. Please find the details attached.`} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none text-sm font-sans"></textarea>
                            </div>

                            <div className="pt-4">
                                <button type="submit" className="w-full py-2.5 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2"><IconCheck size={20} /> Send Offer & Hire</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
