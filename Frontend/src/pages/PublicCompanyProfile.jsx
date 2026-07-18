import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
    IconMapPin, IconWorld, IconBuilding, IconUsers, IconCalendar,
    IconBriefcase, IconBrandLinkedin, IconBrandTwitter, IconBrandFacebook,
    IconArrowLeft
} from "@tabler/icons-react";

export default function PublicCompanyProfile() {
    const { id } = useParams();
    const [activeTab, setActiveTab] = useState("overview");

    const [company, setCompany] = useState(null);
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCompanyDetails = async () => {
            try {
                // Fetch company info
                const companyRes = await fetch(`http://localhost:4000/api/auth/company/${id}`);
                const companyData = companyRes.ok ? await companyRes.json() : null;

                // Fetch real jobs 
                const jobsRes = await fetch(`http://localhost:4000/api/jobs/company/${id}`);
                const jobsData = jobsRes.ok ? await jobsRes.json() : [];

                setCompany(companyData);
                setJobs(jobsData);
            } catch (error) {
                console.error("Failed to fetch company profile:", error);
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchCompanyDetails();
        }
    }, [id]);

    const tabs = [
        { id: "overview", label: "Overview" },
        { id: "jobs", label: "Open Jobs" },
        { id: "culture", label: "Culture" },
    ];

    if (loading) {
        return (
            <div className="min-h-screen bg-[#F0F2F5] flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1A75E8]"></div>
            </div>
        );
    }

    if (!company) {
        return (
            <div className="min-h-screen bg-[#F0F2F5] flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Company Not Found</h2>
                    <p className="text-gray-600 mb-6">The company you are looking for does not exist.</p>
                    <Link to="/companies" className="px-6 py-2 bg-[#1A75E8] text-white rounded-lg hover:bg-blue-700 transition">
                        Browse Companies
                    </Link>
                </div>
            </div>
        );
    }

    // Default fallbacks for missing values
    let parsedCulture = ["Innovation", "Impact", "Wellness", "Inclusion"];
    try {
        if (company.culture) {
            parsedCulture = JSON.parse(company.culture);
        }
    } catch (e) { }

    const companyCulture = parsedCulture;
    const companySize = company.size || "Not Specified";
    const companyFounded = company.founded || new Date(company.createdAt).getFullYear().toString();
    const companyIndustry = company.industry || "Technology / Service";

    // Setup Social Links
    let companySocials = { linkedin: "", twitter: "", github: "" };
    try {
        if (company.otherUrls) {
            companySocials = JSON.parse(company.otherUrls);
        }
    } catch (e) {
        // Fallback if old comma-separated layout
    }

    return (
        <div className="min-h-screen bg-[#F0F2F5] font-sans pb-20">

            {/* 🔹 HEADER SECTION */}
            <header className="bg-[#0F1137] text-white pt-10 pb-0">
                <div className="max-w-6xl mx-auto px-6">

                    {/* Back Link */}
                    <Link to="/companies" className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors text-sm font-medium">
                        <IconArrowLeft size={16} /> Back to Companies
                    </Link>

                    <div className="flex flex-col md:flex-row gap-8 items-start mb-8">
                        {/* Logo */}
                        <div className="w-32 h-32 md:w-40 md:h-40 rounded-xl border-4 border-white overflow-hidden bg-white shrink-0 flex items-center justify-center text-[#0F1137]">
                            <IconBuilding size={64} className="opacity-20" />
                            <span className="absolute text-4xl font-bold">{company.companyName[0]}</span>
                        </div>

                        {/* Info */}
                        <div className="flex-1 w-full">
                            <h1 className="text-4xl font-bold mb-2">{company.companyName}</h1>
                            <p className="text-lg text-gray-300 flex flex-wrap items-center gap-2 mb-4">
                                <span>{companyIndustry}</span>
                                <span className="text-gray-600">•</span>
                                <span className="flex items-center gap-1"><IconMapPin size={16} /> {company.location || company.country || "Location not specified"}</span>
                            </p>

                            {/* Details Grid */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-6 border-t border-gray-700/50 pt-6">
                                <div>
                                    <p className="text-xs text-gray-400 uppercase font-bold tracking-wider mb-1">Website</p>
                                    <a href={company.website || "#"} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 flex items-center gap-1 text-sm font-medium">
                                        <IconWorld size={14} /> Visit Site
                                    </a>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-400 uppercase font-bold tracking-wider mb-1">Size</p>
                                    <div className="flex items-center gap-1 text-sm">
                                        <IconUsers size={14} className="text-gray-500" /> {companySize}
                                    </div>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-400 uppercase font-bold tracking-wider mb-1">Founded</p>
                                    <div className="flex items-center gap-1 text-sm">
                                        <IconCalendar size={14} className="text-gray-500" /> {companyFounded}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Tabs Navigation */}
                    <div className="flex gap-8 border-b border-gray-700/50 mt-8 overflow-x-auto">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`pb-4 text-sm font-medium border-b-2 transition-colors whitespace-nowrap px-1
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
                                <section className="bg-white rounded-xl p-8 shadow-sm border border-gray-200">
                                    <h2 className="text-xl font-bold text-gray-900 mb-4">About {company.companyName}</h2>
                                    <p className="text-gray-600 leading-relaxed whitespace-pre-line text-lg">
                                        {company.about || "This company has not provided a comprehensive 'About' description yet."}
                                    </p>

                                    <div className="mt-8 p-6 bg-blue-50 rounded-xl border border-blue-100">
                                        <h3 className="font-bold text-[#0F1137] mb-2">Why join us?</h3>
                                        <p className="text-gray-600 italic">"Explore engaging challenges alongside an incredible team."</p>
                                    </div>
                                </section>
                            </div>
                        )}

                        {/* JOBS TAB */}
                        {activeTab === "jobs" && (
                            <div className="space-y-4 animate-in fade-in duration-300">
                                <h2 className="text-xl font-bold text-gray-900 mb-4">{jobs.length} Open Positions</h2>
                                {jobs.length === 0 ? (
                                    <div className="bg-white p-8 rounded-xl border border-gray-200 text-center text-gray-500 shadow-sm">
                                        No open positions available at this time.
                                    </div>
                                ) : (
                                    jobs.map(job => (
                                        <div key={job.id} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:border-blue-300 transition-all group">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{job.title}</h3>
                                                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                                                        <span className="flex items-center gap-1.5"><IconBriefcase size={16} /> {job.type || "Full Time"}</span>
                                                        <span className="flex items-center gap-1.5"><IconMapPin size={16} /> {job.location || 'Remote'}</span>
                                                        <span className="text-gray-400">• Posted {new Date(job.createdAt).toLocaleDateString()}</span>
                                                    </div>
                                                </div>
                                                <Link
                                                    to={`/job/${job.id}`}
                                                    className="px-5 py-2 bg-[#1A75E8] text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition shadow-sm"
                                                >
                                                    View Details
                                                </Link>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        )}

                        {/* CULTURE TAB */}
                        {activeTab === "culture" && (
                            <div className="space-y-6 animate-in fade-in duration-300">
                                <section className="bg-white rounded-xl p-8 shadow-sm border border-gray-200">
                                    <h2 className="text-xl font-bold text-gray-900 mb-6">Culture & Values</h2>
                                    <div className="flex flex-wrap gap-3">
                                        {companyCulture.map((value, index) => (
                                            <span key={index} className="px-5 py-2.5 bg-green-50 text-green-700 font-semibold rounded-full border border-green-100">
                                                {value}
                                            </span>
                                        ))}
                                    </div>
                                </section>
                            </div>
                        )}

                    </div>

                    {/* RIGHT COLUMN (Sidebar) */}
                    <div className="space-y-6">

                        {/* Social Links */}
                        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                            <h3 className="font-bold text-gray-900 mb-4">Connect with us</h3>
                            <div className="space-y-4">
                                {(!companySocials.linkedin && !companySocials.twitter && !companySocials.github) && (
                                    <p className="text-sm text-gray-500">No social links provided.</p>
                                )}
                                {companySocials.linkedin && (
                                    <a href={companySocials.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-600 hover:text-[#0077b5] transition-colors p-2 hover:bg-gray-50 rounded-lg">
                                        <IconBrandLinkedin size={24} />
                                        <span className="font-medium">LinkedIn</span>
                                    </a>
                                )}
                                {companySocials.twitter && (
                                    <a href={companySocials.twitter} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-600 hover:text-[#1DA1F2] transition-colors p-2 hover:bg-gray-50 rounded-lg">
                                        <IconBrandTwitter size={24} />
                                        <span className="font-medium">Twitter</span>
                                    </a>
                                )}
                                {companySocials.github && (
                                    <a href={companySocials.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-600 hover:text-[#333] transition-colors p-2 hover:bg-gray-50 rounded-lg">
                                        <IconBrandGithub size={24} />
                                        <span className="font-medium">GitHub</span>
                                    </a>
                                )}
                            </div>
                        </div>

                    </div>
                </div>
            </main>
        </div>
    );
}
