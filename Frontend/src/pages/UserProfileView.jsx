import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import EditProfileModal from "../components/EditProfileModal";
import { usePremium } from "@/context/PremiumContext";
import { useToast } from "@/context/ToastContext";
import {
  IconEdit, IconMapPin, IconMail, IconPhone, IconDownload,
  IconBrandLinkedin, IconBrandGithub, IconBriefcase, IconSchool, IconCertificate, IconDots,
  IconBuilding, IconCalendar, IconVideo, IconX, IconShare
} from "@tabler/icons-react";

export default function UserProfileDashboard() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(() => {
    let baseProfile = null;
    const loggedUser = localStorage.getItem("user");
    let u = loggedUser ? JSON.parse(loggedUser) : null;

    if (u && u.role === "company") return null; // Avoid treating company as user

    const userProfile = u ? localStorage.getItem(`user_profile_${u.id}`) : null;
    if (userProfile) {
      baseProfile = JSON.parse(userProfile);
    } else if (u) {
      baseProfile = {
        name: u.name || "",
        email: u.email || "",
        role: u.role || "user",
        about: "",
        phone: "",
        location: "",
        skills: [],
        languages: u.programmingLanguages ? u.programmingLanguages.split(',').map(l => l.trim()).filter(Boolean) : [],
        education: u.education || "",
        experience: "",
        resume: null
      };
    }

    // Recover resume from user object if user_profile cached it as null or empty object
    if (baseProfile !== null && u && u.resumeUrl) {
      if (!baseProfile.resume || (typeof baseProfile.resume === 'object' && Object.keys(baseProfile.resume).length === 0)) {
        baseProfile.resume = u.resumeUrl;
        baseProfile.resumeName = u.resumeName;
      }
    }

    return baseProfile;
  });

  const loggedUser = localStorage.getItem("user");
  const u = loggedUser ? JSON.parse(loggedUser) : null;
  const userId = u?.id;

  // Fetch full user data from backend
  useEffect(() => {
    const fetchUserData = async () => {
      if (userId) {
        try {
          const response = await fetch(`http://localhost:4000/api/auth/user/${userId}`);
          if (response.ok) {
            const data = await response.json();
            const formatted = {
              name: data.userName || "",
              email: data.email || "",
              role: data.role || "user",
              about: data.about || "",
              phone: data.phone || "",
              location: data.location || "",
              skills: data.programmingLanguages ? data.programmingLanguages.split(',').map(s => s.trim()).filter(Boolean) : [],
              education: data.education || "",
              experience: data.experience || "",
              resume: data.resumeUrl,
              resumeName: data.resumeName
            };
            setProfile(formatted);
            localStorage.setItem(`user_profile_${userId}`, JSON.stringify(formatted));
          }
        } catch (error) {
          console.error("Failed to fetch user data:", error);
        }
      }
    };

    fetchUserData();
  }, [userId]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalStep, setModalStep] = useState(0);
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedInterview, setSelectedInterview] = useState(null);
  const { isPremium } = usePremium();
  const toast = useToast();

  const handleShare = () => {
    const url = `${window.location.origin}/p/vasurao`;
    navigator.clipboard.writeText(url);
    toast.success("Public profile link copied to clipboard!");
  };

  const [applications, setApplications] = useState([]);
  const [loadingApps, setLoadingApps] = useState(false);

  useEffect(() => {
    if (activeTab === "applications" && profile) {
      const fetchApps = async () => {
        setLoadingApps(true);
        try {
          if (userId) {
            const res = await fetch(`http://localhost:4000/api/applications/user/${userId}`);
            if (res.ok) {
              const data = await res.json();
              setApplications(data);
            }
          }
        } catch (error) {
          console.error("Failed to fetch applications:", error);
        } finally {
          setLoadingApps(false);
        }
      };
      fetchApps();
    }
  }, [activeTab, userId]);

  const getStatusColor = (status) => {
    switch (status) {
      case "Pending": return "bg-yellow-50 text-yellow-700 border-yellow-200";
      case "Approved": return "bg-blue-50 text-blue-700 border-blue-200";
      case "Interview": return "bg-purple-50 text-purple-700 border-purple-200";
      case "Hired": return "bg-green-50 text-green-700 border-green-200";
      case "Rejected": return "bg-red-50 text-red-700 border-red-200";
      default: return "bg-gray-50 text-gray-700 border-gray-200";
    }
  };

  const loadProfile = () => {
    if (userId) {
      const saved = localStorage.getItem(`user_profile_${userId}`);
      if (saved) {
        setProfile(JSON.parse(saved));
      }
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    loadProfile();
  };

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F0F2F5]">
        <div className="text-center p-8 bg-white rounded-2xl shadow-sm">
          <p className="text-gray-500 mb-4">No profile found.</p>
          <button
            onClick={() => navigate("/user/profile")}
            className="px-6 py-2 bg-[#1A75E8] text-white rounded-lg hover:bg-blue-700 transition"
          >
            Create Profile
          </button>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "applications", label: "Applications" },
    { id: "experience", label: "Experience" },
    { id: "education", label: "Education" },
    { id: "skills", label: "Skills & Languages" },
  ];

  return (
    <div className="min-h-screen bg-[#F0F2F5] font-sans pb-20">

      {/* 🔹 HEADER SECTION (Dark Theme based on reference) */}
      <header className="bg-[#1E293B] text-white pt-10 pb-0">
        <div className="max-w-6xl mx-auto px-6">

          {/* Breadcrumbs (Mock) */}

          <div className="flex flex-col md:flex-row gap-8 items-start mb-8">
            {/* Avatar */}
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white overflow-hidden bg-gray-200 shrink-0">
              {profile.avatar ? (
                <img src={URL.createObjectURL(profile.avatar)} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-4xl text-gray-400 bg-gray-100">👤</div>
              )}
            </div>

            {/* Info */}
            <div className="flex-1 w-full">
              <div className="flex justify-between items-start">
                <div>
                  <h1 className="text-3xl font-bold flex items-center gap-3">
                    {profile.name || "Your Name"}
                    {isPremium && (
                      <div className="flex items-center gap-1 px-2.5 py-1 bg-[#FFD700] text-black rounded-full text-xs font-bold tracking-wide shadow-lg shadow-yellow-500/20">
                        <IconCertificate size={14} stroke={3} /> PRO
                      </div>
                    )}
                  </h1>
                  <p className="text-lg text-gray-300 mt-1">Full Stack Developer <span className="text-gray-500">•</span> Job Seeker</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={handleShare}
                    className="bg-white text-gray-700 px-4 py-2 rounded-lg font-semibold hover:bg-gray-50 transition border border-gray-200 flex items-center gap-2 text-sm"
                  >
                    <IconShare size={16} /> Share
                  </button>
                  <button
                    onClick={() => {
                      setModalStep(0);
                      setIsModalOpen(true);
                    }}
                    className="px-4 py-2 bg-white text-gray-900 rounded-lg text-sm font-medium hover:bg-gray-100 transition flex items-center gap-2"
                  >
                    <IconEdit size={16} /> Edit Profile
                  </button>
                </div>
              </div>

              {/* Contact Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 border-t border-gray-700 pt-6">
                <div>
                  <p className="text-xs text-gray-400 uppercase font-bold tracking-wider mb-1">Phone</p>
                  <div className="flex items-center gap-2">
                    <IconPhone size={16} className="text-gray-400" />
                    <span>{profile.phone || "—"}</span>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase font-bold tracking-wider mb-1">Email</p>
                  <div className="flex items-center gap-2">
                    <IconMail size={16} className="text-gray-400" />
                    <span>{profile.email || "—"}</span>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase font-bold tracking-wider mb-1">Location</p>
                  <div className="flex items-center gap-2">
                    <IconMapPin size={16} className="text-gray-400" />
                    <span>{profile.location || "—"}</span>
                  </div>
                </div>
              </div>

              {/* About */}
              <div className="mt-6">
                <p className="text-gray-300 leading-relaxed max-w-4xl">
                  {profile.about ? (
                    profile.about.length > 200 ? profile.about.substring(0, 200) + "..." : profile.about
                  ) : (
                    "No about info added yet."
                  )}
                  {profile.about && profile.about.length > 200 && <button className="text-blue-400 text-sm ml-2 hover:underline">View More</button>}
                </p>
              </div>
            </div>
          </div>

          {/* Tabs Navigation */}
          <div className="flex gap-8 border-b border-gray-700 mt-4 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`pb-4 text-sm font-medium border-b-2 transition-colors whitespace-nowrap
                                ${activeTab === tab.id
                    ? "text-blue-400 border-blue-400"
                    : "text-gray-400 border-transparent hover:text-white"
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* 🔹 CONTENT AREA */}
      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* LEFT COLUMN (Main) */}
          <div className="lg:col-span-2 space-y-8">

            {/* OVERVIEW TAB */}
            {activeTab === "overview" && (
              <div className="space-y-6 animate-in fade-in duration-300">
                {/* About Section Full */}
                <section className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                  <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    About Me
                  </h2>
                  <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                    {profile.about || "Add a bio to tell recruiters about yourself."}
                  </p>
                </section>

                {/* Badges / Stats Mock */}
                <section className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                  <h2 className="text-lg font-bold text-gray-900 mb-4">Achievements</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center gap-4 p-4 border border-gray-100 rounded-lg bg-green-50">
                      <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                        <IconCertificate size={20} />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900">Profile Completed</h3>
                        <p className="text-xs text-gray-500">All sections filled</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 p-4 border border-gray-100 rounded-lg bg-blue-50">
                      <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                        <IconBriefcase size={20} />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900">Active Job Seeker</h3>
                        <p className="text-xs text-gray-500">Ready to hire</p>
                      </div>
                    </div>
                  </div>
                </section>
              </div>
            )}

            {/* APPLICATIONS TAB */}
            {activeTab === "applications" && (
              <div className="space-y-6 animate-in fade-in duration-300">
                <section className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                  <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                    Job Applications
                    {loadingApps && <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-900 ml-2"></div>}
                  </h2>
                  <div className="space-y-4">
                    {!loadingApps && applications.length === 0 ? (
                      <p className="text-gray-500 text-center py-8 bg-gray-50 rounded-xl border border-dashed border-gray-300">
                        You haven't applied to any jobs yet.
                      </p>
                    ) : (
                      applications.map((app) => (
                        <div key={app.id} className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row gap-4 items-center">

                          {/* Company Logo */}
                          <div className="w-12 h-12 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center text-xl flex-shrink-0">
                            🏢
                          </div>

                          {/* Job Info */}
                          <div className="flex-1 w-full text-center md:text-left">
                            <h3 className="text-base font-bold text-gray-900">{app.job.title}</h3>
                            <div className="text-xs text-gray-500 mt-1 flex flex-wrap justify-center md:justify-start gap-3">
                              <span className="flex items-center gap-1"><IconBuilding size={14} /> {app.job.company.companyName}</span>
                              <span className="flex items-center gap-1"><IconMapPin size={14} /> {app.job.location || app.job.company.location || 'Remote'}</span>
                              <span className="flex items-center gap-1"><IconCalendar size={14} /> Applied: {new Date(app.createdAt).toLocaleDateString()}</span>
                            </div>
                          </div>

                          {/* Status & Action */}
                          <div className="flex flex-col items-center md:items-end w-full md:w-1/3 text-right">
                            <span className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide border ${getStatusColor(app.status)} mb-2 block w-max ml-auto`}>
                              {app.status}
                            </span>
                            {app.status === "Interview" && app.interviewDate && (
                              <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 text-left w-full mt-2 shadow-sm">
                                <p className="text-xs font-bold text-blue-900 mb-1 flex items-center gap-1"><IconCalendar size={14} className="text-blue-600" /> Interview Scheduled</p>
                                <p className="text-xs text-blue-800"><strong>Date:</strong> {app.interviewDate}</p>
                                <p className="text-xs text-blue-800"><strong>Time:</strong> {app.interviewTime}</p>
                                {app.interviewLink && (
                                  <a href={app.interviewLink.startsWith('http') ? app.interviewLink : `https://${app.interviewLink}`} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 hover:text-blue-800 font-semibold underline block mt-1 break-all">
                                    Join Meeting Link
                                  </a>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </section>
              </div>
            )}


            {/* EXPERIENCE TAB (Mock Data Area) */}
            {activeTab === "experience" && (
              <div className="space-y-6 animate-in fade-in duration-300">
                <section className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-lg font-bold text-gray-900">Work Experience</h2>
                    <button onClick={() => {
                      setModalStep(6);
                      setIsModalOpen(true);
                    }} className="text-sm text-blue-600 hover:underline">
                      + Add Experience
                    </button>
                  </div>
                  {profile.experience ? (
                    <p className="text-gray-700 whitespace-pre-line leading-relaxed border border-gray-100 p-4 rounded-lg bg-gray-50">
                      {profile.experience}
                    </p>
                  ) : (
                    <p className="text-gray-500 italic">No work experience added yet.</p>
                  )}
                </section>
              </div>
            )}

            {/* EDUCATION TAB */}
            {activeTab === "education" && (
              <div className="space-y-6 animate-in fade-in duration-300">
                <section className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-lg font-bold text-gray-900">Education</h2>
                    <button onClick={() => {
                      setModalStep(7);
                      setIsModalOpen(true);
                    }} className="text-sm text-blue-600 hover:underline">
                      + Add Education
                    </button>
                  </div>
                  {profile.education ? (
                    <p className="text-gray-700 whitespace-pre-line leading-relaxed border border-gray-100 p-4 rounded-lg bg-gray-50">
                      {profile.education}
                    </p>
                  ) : (
                    <p className="text-gray-500 italic">No education details added yet.</p>
                  )}
                </section>
              </div>
            )}

            {/* SKILLS TAB */}
            {activeTab === "skills" && (
              <div className="space-y-6 animate-in fade-in duration-300">
                <section className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                  <h2 className="text-lg font-bold text-gray-900 mb-6">Skills & Languages</h2>
                  {((profile.skills && profile.skills.length > 0) || (profile.languages && profile.languages.length > 0)) ? (
                    <div className="flex flex-wrap gap-2">
                      {profile.languages?.map((lang, index) => (
                        <span key={`lang-${index}`} className="px-4 py-2 bg-indigo-50 text-indigo-700 font-medium rounded-full text-sm border border-indigo-100 shadow-sm">
                          {lang}
                        </span>
                      ))}
                      {profile.skills?.map((skill, index) => (
                        <span key={`skill-${index}`} className="px-4 py-2 bg-blue-50 text-blue-700 font-medium rounded-full text-sm border border-blue-100 shadow-sm">
                          {skill}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 italic">No skills or languages added yet.</p>
                  )}
                </section>
              </div>
            )}

          </div>

          {/* RIGHT COLUMN (Sidebar) */}
          <div className="sapce-y-8">
            {/* Resume Card */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-6">
              <h3 className="font-bold text-gray-900 mb-4">Resume / CV</h3>
              {profile.resume && (typeof profile.resume === "string" || profile.resume.name) ? (
                <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-red-100 text-red-600 rounded-lg">
                      <IconDownload size={20} />
                    </div>
                    <div>
                      <p className="font-medium text-sm text-gray-900 truncate max-w-[140px]" title={profile.resumeName || (typeof profile.resume === "string" ? profile.resume.split('/').pop() : profile.resume.name)}>
                        {profile.resumeName || (typeof profile.resume === "string" ? profile.resume.split('/').pop() : profile.resume.name)}
                      </p>
                      <p className="text-xs text-gray-500">
                        {typeof profile.resume === "string" ? "Uploaded PDF" : (profile.resume.size ? `${(profile.resume.size / 1024).toFixed(1)} KB` : "Saved File")}
                      </p>
                    </div>
                  </div>
                  {typeof profile.resume === "string" ? (
                    <a href={`http://localhost:4000${profile.resume}`} target="_blank" rel="noopener noreferrer" className="text-blue-600 text-sm font-medium hover:underline">Download</a>
                  ) : (
                    <button
                      onClick={() => {
                        if (profile.resume instanceof File) {
                          window.open(URL.createObjectURL(profile.resume), '_blank');
                        } else {
                          toast.info("Please re-upload your file or sync with the server to view it.");
                        }
                      }}
                      className="text-blue-600 text-sm font-medium hover:underline"
                    >
                      View
                    </button>
                  )}
                </div>
              ) : (
                <div className="text-center p-6 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                  <p className="text-sm text-gray-500">No resume uploaded.</p>
                  <button onClick={() => {
                    setModalStep(4);
                    setIsModalOpen(true);
                  }} className="text-blue-600 text-sm font-medium mt-2 hover:underline">Upload Resume</button>
                </div>
              )}
            </div>

            {/* Social Links */}
            {(profile.linkedinUrl || profile.githubUrl) ? (
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <h3 className="font-bold text-gray-900 mb-4">Connect</h3>
                <div className="space-y-4">
                  {profile.linkedinUrl && (
                    <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-600 hover:text-[#0077b5] transition-colors">
                      <IconBrandLinkedin size={24} />
                      <span className="text-sm font-medium">LinkedIn</span>
                    </a>
                  )}
                  {profile.githubUrl && (
                    <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-600 hover:text-black transition-colors">
                      <IconBrandGithub size={24} />
                      <span className="text-sm font-medium">GitHub</span>
                    </a>
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <h3 className="font-bold text-gray-900 mb-4">Connect</h3>
                <p className="text-sm text-gray-500">No social links added yet.</p>
                <button onClick={() => {
                  setModalStep(0);
                  setIsModalOpen(true);
                }} className="text-blue-600 text-sm font-medium hover:underline mt-2 inline-block">Add Social Links</button>
              </div>
            )}

          </div>
        </div>
      </main>

      {/* INTERVIEW DETAILS MODAL */}
      {selectedInterview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedInterview(null)}></div>
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md relative z-10 overflow-hidden animate-in fade-in zoom-in-95 duration-200">

            <div className="bg-purple-600 p-6 text-white text-center">
              <h3 className="text-xl font-bold">Interview Scheduled!</h3>
              <p className="text-purple-100 text-sm mt-1">Good luck, you're one step closer!</p>
            </div>

            <button
              onClick={() => setSelectedInterview(null)}
              className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/30 text-white rounded-full transition-colors"
            >
              <IconX size={20} />
            </button>

            <div className="p-6 space-y-6">
              <div className="text-center">
                <h4 className="font-bold text-gray-900 text-lg">{selectedInterview.jobTitle}</h4>
                <p className="text-gray-500">{selectedInterview.company}</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                  <div className="p-2 bg-purple-100 text-purple-600 rounded-lg">
                    <IconCalendar size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-bold uppercase">Date & Time</p>
                    <p className="text-gray-900 font-medium">{selectedInterview.interviewDetails.date} • {selectedInterview.interviewDetails.time}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                  <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                    <IconVideo size={24} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-500 font-bold uppercase">Meeting Link</p>
                    <a href={selectedInterview.interviewDetails.link} target="_blank" rel="noopener noreferrer" className="text-blue-600 font-medium hover:underline truncate block">
                      {selectedInterview.interviewDetails.link}
                    </a>
                  </div>
                </div>

                <div className="text-center pt-2">
                  <p className="text-sm text-gray-500">Interviewer: <span className="font-medium text-gray-900">{selectedInterview.interviewDetails.interviewer}</span></p>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => setSelectedInterview(null)}
                  className="w-full py-3 bg-gray-100 text-gray-700 font-medium rounded-xl hover:bg-gray-200 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {isModalOpen && (
        <EditProfileModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          initialStep={modalStep}
          onSave={loadProfile}
        />
      )}
    </div>
  );
}
