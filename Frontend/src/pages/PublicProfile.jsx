import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { IconMapPin, IconCertificate, IconBriefcase, IconSchool, IconBrandGithub, IconWorld } from "@tabler/icons-react";

export default function PublicProfile() {
    const { id } = useParams(); // In a real app, use this ID to fetch data
    const [activeTab, setActiveTab] = useState("overview");

    // Mock Data (Static for now)
    const user = {
        name: "Vasurao",
        headline: "Senior Frontend Engineer | React & Node.js Enthusiast",
        location: "Visakhapatnam, India",
        bio: "Passionate developer with over 5 years of experience building scalable web applications. I love solving complex problems and creating intuitive user experiences. Currently exploring AI-driven development tools.",
        skills: ["React", "Next.js", "Node.js", "TypeScript", "Tailwind CSS", "GraphQL", "PostgreSQL", "Docker"],
        experiences: [
            { id: 1, role: "Senior Frontend Engineer", company: "TechFlow Solutions", duration: "2023 - Present", description: "Leading the frontend team in rebuilding the core product dashboard using Next.js." },
            { id: 2, role: "Full Stack Developer", company: "DevCircle", duration: "2021 - 2023", description: "Developed and maintained full-stack MERN applications for various clients." }
        ],
        education: [
            { id: 1, degree: "B.Tech in Computer Science", school: "Andhra University", year: "2017 - 2021" }
        ],
        isPremium: true
    };

    return (
        <div className="min-h-screen bg-[#F0F2F5] pb-20 font-sans">

            {/* HER0 BACKGROUND */}
            <div className="h-60 bg-gradient-to-r from-blue-600 to-[#0F1137]"></div>

            <div className="max-w-5xl mx-auto px-6 -mt-24 relative">

                {/* PROFILE HEADER CARD */}
                <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 md:p-8 flex flex-col md:flex-row items-start md:items-end gap-6 relative overflow-hidden">

                    {/* AVATAR */}
                    <div className="relative">
                        <div className="w-36 h-36 rounded-full bg-white p-1 shadow-md">
                            <div className="w-full h-full rounded-full bg-gray-200 flex items-center justify-center text-5xl">
                                👨‍💻
                            </div>
                        </div>
                        {user.isPremium && (
                            <div className="absolute bottom-1 right-1 bg-black text-[#FFD700] p-1.5 rounded-full border-2 border-white shadow-sm" title="Premium Member">
                                <IconCertificate size={18} fill="#FFD700" />
                            </div>
                        )}
                    </div>

                    {/* TEXT INFO */}
                    <div className="flex-1 pb-2">
                        <div className="flex flex-col md:flex-row md:items-center gap-2 mb-1">
                            <h1 className="text-3xl font-bold text-[#0F1137]">{user.name}</h1>
                            {user.isPremium && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-yellow-100 text-yellow-800 rounded text-[10px] font-bold uppercase tracking-wider border border-yellow-200">
                                    PRO
                                </span>
                            )}
                        </div>
                        <p className="text-gray-600 font-medium mb-3 text-lg leading-snug">{user.headline}</p>

                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                            <div className="flex items-center gap-1.5">
                                <IconMapPin size={16} />
                                {user.location}
                            </div>
                            <div className="flex items-center gap-3">
                                <a href="#" className="hover:text-blue-600 transition-colors flex items-center gap-1"><IconBrandGithub size={16} /> GitHub</a>
                                <a href="#" className="hover:text-blue-600 transition-colors flex items-center gap-1"><IconWorld size={16} /> Website</a>
                            </div>
                        </div>
                    </div>

                    <div className="absolute top-6 right-6 flex flex-col items-end">
                        <div className="px-3 py-1 bg-gray-100 rounded text-xs text-gray-500 font-mono">
                            frecom.com/p/{id || "vasurao"}
                        </div>
                    </div>
                </div>

                {/* CONTENT TABS */}
                <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* LEFT SIDEBAR (Skills & Bio) */}
                    <div className="lg:col-span-1 space-y-8">

                        {/* BIO */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                            <h3 className="font-bold text-[#0F1137] text-lg mb-4">About</h3>
                            <p className="text-gray-600 leading-relaxed text-[15px]">
                                {user.bio}
                            </p>
                        </div>

                        {/* SKILLS */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                            <h3 className="font-bold text-[#0F1137] text-lg mb-4">Skills</h3>
                            <div className="flex flex-wrap gap-2">
                                {user.skills.map(skill => (
                                    <span key={skill} className="px-3 py-1.5 bg-blue-50 text-[#1A75E8] rounded-lg text-sm font-medium border border-blue-100">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* MAIN CONTENT (Experience & Education) */}
                    <div className="lg:col-span-2 space-y-6">

                        {/* EXPERIENCE */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                            <h3 className="font-bold text-[#0F1137] text-lg mb-6 flex items-center gap-2">
                                <IconBriefcase className="text-[#1A75E8]" size={22} /> Experience
                            </h3>
                            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-2.5 before:-translate-x-px md:before:left-36 md:before:translate-x-0 md:before:ml-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
                                {user.experiences.map((exp) => (
                                    <div key={exp.id} className="relative pl-8 md:pl-0">
                                        <div className="md:flex items-center justify-between group">
                                            <div className="hidden md:block w-32 pr-6 text-right text-sm text-gray-500 font-medium">{exp.duration}</div>

                                            <div className="absolute left-0 h-5 w-5 rounded-full border-2 border-white bg-[#1A75E8] shadow md:left-36 md:-ml-2.5"></div>

                                            <div className="flex-1 md:pl-12">
                                                <h4 className="font-bold text-gray-900 text-lg">{exp.role}</h4>
                                                <div className="text-[#1A75E8] font-medium mb-2">{exp.company}</div>
                                                <div className="md:hidden text-xs text-gray-500 mb-2 font-medium">{exp.duration}</div>
                                                <p className="text-gray-600 text-sm leading-relaxed">{exp.description}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* EDUCATION */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                            <h3 className="font-bold text-[#0F1137] text-lg mb-6 flex items-center gap-2">
                                <IconSchool className="text-[#1A75E8]" size={22} /> Education
                            </h3>
                            <div className="space-y-4">
                                {user.education.map((edu) => (
                                    <div key={edu.id} className="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition border border-transparent hover:border-gray-100">
                                        <div className="w-12 h-12 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                                            <IconSchool size={24} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-900">{edu.school}</h4>
                                            <p className="text-gray-600 text-sm">{edu.degree}</p>
                                            <p className="text-xs text-gray-400 mt-1">{edu.year}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>

                <div className="mt-12 text-center">
                    <Link to="/">
                        <div className="inline-flex flex-col items-center">
                            <span className="text-gray-400 text-xs font-semibold tracking-widest uppercase mb-1">Powered By</span>
                            <span className="text-2xl font-bold text-[#1A75E8]">FreCom</span>
                        </div>
                    </Link>
                </div>

            </div>
        </div>
    );
}
