import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import EditBusinessProfileModal from "../components/EditBusinessProfileModal";
import {
  IconEdit, IconMapPin, IconWorld, IconBuilding, IconUsers, IconCalendar,
  IconPlus, IconBriefcase, IconBrandLinkedin, IconBrandTwitter, IconBrandFacebook,
  IconSearch, IconFilter
} from "@tabler/icons-react";

export default function BusinessProfileView() {
  const navigate = useNavigate();

  // Helper to get current company ID
  const getCompanyId = () => {
    const user = localStorage.getItem("user");
    if (user) {
      const u = JSON.parse(user);
      return u.id;
    }
    return null;
  };

  const companyId = getCompanyId();
  const FINAL_KEY = `company_profile_${companyId}`;

  const [company, setCompany] = useState(() => {
    // Initial load: either mapped from login/register 'user' object or 'company_profile_ID'
    if (companyId) {
      const companyProfile = localStorage.getItem(FINAL_KEY);
      if (companyProfile) return JSON.parse(companyProfile);
    }

    // Fallback to basic details from login
    const loggedCompany = localStorage.getItem("user");
    if (loggedCompany) {
      const c = JSON.parse(loggedCompany);
      if (c.role === "user") return null; // Avoid treating user as company
      return {
        id: c.id,
        name: c.name || "",
        email: c.email || "",
        role: c.role || "company",
        industry: c.industry || "IT & Tech",
        location: c.location || "",
        size: c.size || "",
        founded: c.founded || "",
        website: c.website || "",
        tagline: "",
        about: c.about || "",
        culture: c.culture ? (typeof c.culture === 'string' ? [c.culture] : c.culture) : [],
        logo: null,
        socials: c.otherUrls ? JSON.parse(c.otherUrls) : { linkedin: "", twitter: "", facebook: "" }
      };
    }
    return null;
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  // Fetch full company data from backend
  useEffect(() => {
    const fetchCompanyData = async () => {
      if (companyId) {
        try {
          const response = await fetch(`http://localhost:4000/api/auth/company/${companyId}`);
          if (response.ok) {
            const data = await response.json();
            let culture = [];
            if (data.culture) {
              if (typeof data.culture === 'string') {
                try {
                  culture = JSON.parse(data.culture);
                  if (!Array.isArray(culture)) culture = [data.culture];
                } catch {
                  culture = [data.culture];
                }
              } else if (Array.isArray(data.culture)) {
                culture = data.culture;
              }
            }

            const formatted = {
              id: data.id,
              name: data.companyName,
              email: data.email,
              industry: data.industry || "IT & Tech",
              location: data.location || "",
              country: data.country || "",
              contactNumber: data.contactNumber || "",
              size: data.size || "",
              founded: data.founded || "",
              website: data.website || "",
              about: data.about || "",
              culture: culture,
              socials: data.otherUrls ? JSON.parse(data.otherUrls) : { linkedin: "", twitter: "", facebook: "" }
            };
            setCompany(formatted);
            localStorage.setItem(FINAL_KEY, JSON.stringify(formatted));
          }
        } catch (error) {
          console.error("Failed to fetch company data:", error);
        }
      }
    };

    fetchCompanyData();
  }, [companyId]);

  const loadProfile = () => {
    if (companyId) {
      const saved = localStorage.getItem(FINAL_KEY);
      if (saved) {
        setCompany(JSON.parse(saved));
      }
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    loadProfile();
  };

  if (!company) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F0F2F5]">
        <div className="text-center p-8 bg-white rounded-2xl shadow-sm">
          <p className="text-gray-500 mb-4">No company profile found.</p>
          <button
            onClick={() => navigate("/company/profile")}
            className="px-6 py-2 bg-[#1A75E8] text-white rounded-lg hover:bg-blue-700 transition"
          >
            Create Company Profile
          </button>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "jobs", label: "Jobs" },
    { id: "culture", label: "Culture & Benefits" },
  ];

  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const fetchJobs = async () => {
      if (company?.id) {
        try {
          const response = await fetch(`http://localhost:4000/api/jobs/company/${company.id}`);
          if (response.ok) {
            const data = await response.json();
            setJobs(data);
          }
        } catch (error) {
          console.error("Failed to fetch jobs:", error);
        }
      }
    };

    fetchJobs();
  }, [company?.id]);

  return (
    <div className="min-h-screen bg-[#F0F2F5] font-sans pb-20">

      {/* 🔹 HEADER SECTION */}
      <header className="bg-[#1E293B] text-white pt-10 pb-0">
        <div className="max-w-6xl mx-auto px-6">

          <div className="flex flex-col md:flex-row gap-8 items-start mb-8">
            {/* Logo */}
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-xl border-4 border-white overflow-hidden bg-white shrink-0 flex items-center justify-center">
              {company.logo ? (
                <img src={URL.createObjectURL(company.logo)} className="w-full h-full object-contain" />
              ) : (
                <IconBuilding size={64} className="text-gray-300" />
              )}
            </div>

            {/* Info */}
            <div className="flex-1 w-full">
              <div className="flex justify-between items-start">
                <div>
                  <h1 className="text-3xl font-bold">{company.name || "Company Name"}</h1>
                  <p className="text-lg text-gray-300 mt-1">{company.industry || "Industry"} <span className="text-gray-500">•</span> {company.location || "Location"}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="px-4 py-2 bg-white text-gray-900 rounded-lg text-sm font-medium hover:bg-gray-100 transition flex items-center gap-2"
                  >
                    <IconEdit size={16} /> Edit Profile
                  </button>
                </div>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 border-t border-gray-700 pt-6">
                <div>
                  <p className="text-xs text-gray-400 uppercase font-bold tracking-wider mb-1">Website</p>
                  <div className="flex items-center gap-2">
                    <IconWorld size={16} className="text-gray-400" />
                    <a href={company.website} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline truncate">
                      {company.website || "—"}
                    </a>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase font-bold tracking-wider mb-1">Company Size</p>
                  <div className="flex items-center gap-2">
                    <IconUsers size={16} className="text-gray-400" />
                    <span>{company.size || "—"} employees</span>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase font-bold tracking-wider mb-1">Founded</p>
                  <div className="flex items-center gap-2">
                    <IconCalendar size={16} className="text-gray-400" />
                    <span>{company.founded || "—"}</span>
                  </div>
                </div>
              </div>

              {/* Tagline / Short Intro */}
              <div className="mt-6">
                <p className="text-gray-300 leading-relaxed max-w-4xl italic">
                  "{company.tagline || `We are ${company.name}, leading the way in ${company.industry}.`}"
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

          {/* LEFT COLUMN (Main Content) */}
          <div className="lg:col-span-2 space-y-8">

            {/* OVERVIEW TAB */}
            {activeTab === "overview" && (
              <div className="space-y-6 animate-in fade-in duration-300">
                <section className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                  <h2 className="text-lg font-bold text-gray-900 mb-4">About Company</h2>
                  <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                    {company.about || "Add a description to tell candidates about your company."}
                  </p>
                </section>
              </div>
            )}

            {/* JOBS TAB */}
            {activeTab === "jobs" && (
              <div className="space-y-6 animate-in fade-in duration-300">
                <div className="flex justify-between items-center mb-2">
                  <h2 className="text-lg font-bold text-gray-900">Active Job Postings</h2>
                  <Link to="/post-job" className="text-sm font-medium text-white bg-[#1A75E8] px-4 py-2 rounded-lg hover:bg-blue-600 transition flex items-center gap-2">
                    <IconPlus size={16} /> Post New Job
                  </Link>
                </div>
                <div className="grid gap-4">
                  {jobs.length > 0 ? jobs.map(job => (
                    <div key={job.id} className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:border-blue-300 transition-colors group">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{job.title}</h3>
                          <div className="flex items-center gap-3 mt-1 text-sm text-gray-500">
                            <span className="flex items-center gap-1"><IconBriefcase size={14} /> {job.type}</span>
                            <span className="flex items-center gap-1"><IconMapPin size={14} /> {job.location || 'Remote'}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="text-2xl font-bold text-gray-900">{job._count?.applications || 0}</span>
                          <p className="text-xs text-gray-500 uppercase font-bold">Applicants</p>
                        </div>
                      </div>
                      <div className="mt-4 pt-4 border-t border-gray-100 flex gap-3">
                        <Link to={`/job/${job.id}`} className="flex-1 flex items-center justify-center py-2 bg-gray-50 hover:bg-gray-100 text-gray-700 text-sm font-medium rounded-lg transition-colors">View Details</Link>
                        <Link to="/applicants" className="flex-1 flex items-center justify-center py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 text-sm font-medium rounded-lg transition-colors">Manage Applicants</Link>
                      </div>
                    </div>
                  )) : (
                    <div className="text-center py-10 bg-gray-50 rounded-xl border border-dashed border-gray-300">
                      <p className="text-gray-500 mb-2">You haven't posted any jobs yet.</p>
                      <Link to="/post-job" className="text-blue-600 hover:underline">Post your first job here.</Link>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* APPLICANTS TAB */}
            {activeTab === "applicants" && (
              <div className="space-y-6 animate-in fade-in duration-300">
                <section className="bg-white rounded-xl p-8 shadow-sm border border-gray-200 text-center">
                  <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconUsers size={32} />
                  </div>
                  <h2 className="text-xl font-bold text-gray-900 mb-2">Manage Your Applicants</h2>
                  <p className="text-gray-500 max-w-md mx-auto mb-6">View, filter, and manage all candidates who have applied to your job postings.</p>
                  <Link to="/applicants" className="inline-flex items-center gap-2 px-6 py-3 bg-[#1A75E8] text-white font-medium rounded-xl hover:bg-blue-600 transition shadow-lg shadow-blue-200">
                    Go to Applicant Dashboard <IconBriefcase size={18} />
                  </Link>
                </section>
              </div>
            )}


            {/* CULTURE TAB */}
            {activeTab === "culture" && (
              <div className="space-y-6 animate-in fade-in duration-300">
                <section className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                  <h2 className="text-lg font-bold text-gray-900 mb-6">Culture & Values</h2>
                  {company.culture && company.culture.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {company.culture.map((value, index) => (
                        <span key={index} className="px-4 py-2 bg-green-50 text-green-700 font-medium rounded-full text-sm border border-green-100">
                          {value}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 italic">No culture values added yet.</p>
                  )}
                </section>
              </div>
            )}

          </div>

          {/* RIGHT COLUMN (Sidebar) */}
          <div className="space-y-8">

            {/* Social Links */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <h3 className="font-bold text-gray-900 mb-4">Connect</h3>
              {company.socials && Object.values(company.socials).some(Boolean) ? (
                <div className="space-y-4">
                  {company.socials.linkedin && (
                    <a href={company.socials.linkedin} target="_blank" className="flex items-center gap-3 text-gray-600 hover:text-[#0077b5] transition-colors">
                      <IconBrandLinkedin size={24} />
                      <span className="text-sm font-medium">LinkedIn</span>
                    </a>
                  )}
                  {company.socials.twitter && (
                    <a href={company.socials.twitter} target="_blank" className="flex items-center gap-3 text-gray-600 hover:text-[#1DA1F2] transition-colors">
                      <IconBrandTwitter size={24} />
                      <span className="text-sm font-medium">Twitter</span>
                    </a>
                  )}
                  {company.socials.facebook && (
                    <a href={company.socials.facebook} target="_blank" className="flex items-center gap-3 text-gray-600 hover:text-[#1877F2] transition-colors">
                      <IconBrandFacebook size={24} />
                      <span className="text-sm font-medium">Facebook</span>
                    </a>
                  )}
                </div>
              ) : (
                <p className="text-gray-500 text-sm italic">No social links added.</p>
              )}
            </div>

            {/* Contact / Office Info (Mock) */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <h3 className="font-bold text-gray-900 mb-4">Headquarters</h3>
              <div className="flex items-start gap-3 text-sm text-gray-600">
                <IconMapPin size={20} className="text-gray-400 mt-0.5 shrink-0" />
                <span>{company.location || "Location not specified"}</span>
              </div>
            </div>

          </div>
        </div>
      </main>

      {isModalOpen && (
        <EditBusinessProfileModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          initialStep={0}
          onSave={loadProfile}
        />
      )}
    </div>
  );
}
