import { useState, useRef } from "react";
import {
    IconWand, IconDownload, IconDeviceFloppy, IconTemplate,
    IconBriefcase, IconSchool, IconUser, IconMail, IconPhone, IconMapPin, IconBrandLinkedin, IconBrandGithub, IconPlus, IconTrash
} from "@tabler/icons-react";
import { useToast } from "@/context/ToastContext";

export default function ResumeBuilder() {
    const toast = useToast();
    const [template, setTemplate] = useState("modern"); // modern, classic, creative
    const [isEnhancing, setIsEnhancing] = useState(false);

    // Resume Data State
    const [resumeData, setResumeData] = useState({
        personal: {
            name: "Alex Morgan",
            title: "Senior Product Designer",
            email: "alex.morgan@example.com",
            phone: "+1 (555) 012-3456",
            location: "San Francisco, CA",
            linkedin: "linkedin.com/in/alexmorgan",
            website: "alexmorgan.design"
        },
        summary: "Creative designer with a passion for user-centric digital experiences...",
        experience: [
            {
                id: 1,
                role: "Product Designer",
                company: "TechFlow Inc.",
                duration: "2021 - Present",
                description: "Led the redesign of the core mobile app. Increased user retention by 20%."
            }
        ],
        education: [
            {
                id: 1,
                degree: "B.F.A. Interaction Design",
                school: "California College of the Arts",
                year: "2017 - 2021"
            }
        ],
        skills: ["Figma", "React", "Prototyping", "UI/UX", "Design Systems"],
        projects: [
            {
                id: 1,
                name: "E-Commerce Redesign",
                tech: "Figma, React, Tailwind",
                link: "behance.net/ecommerce-redesign",
                description: "Redesigned the entire checkout flow, reducing cart abandonment by 15%."
            }
        ],
        certifications: [
            { id: 1, name: "Google UX Design Professional Certificate", year: "2022" },
            { id: 2, name: "Certified Scrum Master (CSM)", year: "2021" }
        ]
    });

    // 🧠 Human-Like AI Enhancement Logic
    const handleAIEnhance = (id) => {
        setIsEnhancing(true);
        setTimeout(() => {
            setResumeData(prev => {
                const newExp = prev.experience.map(exp => {
                    if (exp.id === id) {
                        return {
                            ...exp,
                            description: "Spearheaded the comprehensive redesign of the core mobile application, resulting in a measurable 20% increase in user retention. Collaborated closely with engineering and product teams to deliver a seamless, accessible user experience that reduced support tickets by 15%."
                        };
                    }
                    return exp;
                });
                return { ...prev, experience: newExp };
            });
            setIsEnhancing(false);
            toast.success("Description enhanced with professional phrasing!");
        }, 1500);
    };

    const handlePrint = () => {
        window.print();
    };

    // --- TEMPLATE RENDERERS ---

    const ModernTemplate = () => (
        <div className="bg-white text-gray-800 h-full p-8 font-sans">
            <header className="border-b-4 border-blue-600 pb-6 mb-6">
                <h1 className="text-4xl font-bold text-gray-900 tracking-tight uppercase">{resumeData.personal.name}</h1>
                <p className="text-xl text-blue-600 font-medium mt-1">{resumeData.personal.title}</p>
                <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1"><IconMail size={14} /> {resumeData.personal.email}</span>
                    <span className="flex items-center gap-1"><IconPhone size={14} /> {resumeData.personal.phone}</span>
                    <span className="flex items-center gap-1"><IconMapPin size={14} /> {resumeData.personal.location}</span>
                </div>
            </header>

            <section className="mb-6">
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Professional Summary</h3>
                <p className="text-gray-700 leading-relaxed">{resumeData.summary}</p>
            </section>

            <section className="mb-6">
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Experience</h3>
                <div className="space-y-6">
                    {resumeData.experience.map(exp => (
                        <div key={exp.id}>
                            <div className="flex justify-between items-baseline">
                                <h4 className="font-bold text-lg text-gray-900">{exp.role}</h4>
                                <span className="text-sm text-gray-500 font-medium">{exp.duration}</span>
                            </div>
                            <div className="text-blue-600 font-medium mb-1">{exp.company}</div>
                            <p className="text-gray-600 text-sm leading-relaxed">{exp.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="mb-6">
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Projects</h3>
                <div className="space-y-4">
                    {resumeData.projects.map(proj => (
                        <div key={proj.id}>
                            <div className="flex justify-between items-baseline">
                                <h4 className="font-bold text-gray-900">{proj.name}</h4>
                                <a href={`https://${proj.link}`} className="text-sm text-blue-600 hover:underline">{proj.link}</a>
                            </div>
                            <div className="text-sm text-gray-500 mb-1 font-medium">{proj.tech}</div>
                            <p className="text-gray-600 text-sm leading-relaxed">{proj.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section>
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Certifications</h3>
                <ul className="list-disc list-inside space-y-1 text-gray-700 text-sm">
                    {resumeData.certifications.map(cert => (
                        <li key={cert.id}><span className="font-medium">{cert.name}</span> <span className="text-gray-400">({cert.year})</span></li>
                    ))}
                </ul>
            </section>
        </div>
    );

    const ClassicTemplate = () => (
        <div className="bg-white text-black h-full p-10 font-serif">
            <header className="text-center border-b border-gray-300 pb-6 mb-8">
                <h1 className="text-3xl font-bold mb-2">{resumeData.personal.name}</h1>
                <div className="text-sm italic flex justify-center gap-3">
                    <span>{resumeData.personal.email}</span>
                    <span>•</span>
                    <span>{resumeData.personal.phone}</span>
                    <span>•</span>
                    <span>{resumeData.personal.location}</span>
                </div>
            </header>

            <section className="mb-6">
                <h3 className="font-bold text-lg border-b border-black mb-3 uppercase text-sm">Experience</h3>
                {resumeData.experience.map(exp => (
                    <div key={exp.id} className="mb-4">
                        <div className="flex justify-between font-bold">
                            <span>{exp.company}</span>
                            <span>{exp.duration}</span>
                        </div>
                        <div className="italic mb-1">{exp.role}</div>
                        <p className="text-sm leading-relaxed text-justify">{exp.description}</p>
                    </div>
                ))}
            </section>

            <section className="mb-6">
                <h3 className="font-bold text-lg border-b border-black mb-3 uppercase text-sm">Key Projects</h3>
                {resumeData.projects.map(proj => (
                    <div key={proj.id} className="mb-3">
                        <div className="flex justify-between font-bold">
                            <span>{proj.name}</span>
                            <span className="font-normal italic text-sm">{proj.link}</span>
                        </div>
                        <div className="text-xs text-gray-600 mb-1">Stack: {proj.tech}</div>
                        <p className="text-sm leading-relaxed text-justify">{proj.description}</p>
                    </div>
                ))}
            </section>

            <section>
                <h3 className="font-bold text-lg border-b border-black mb-3 uppercase text-sm">Certifications</h3>
                <ul className="space-y-1 text-sm">
                    {resumeData.certifications.map(cert => (
                        <li key={cert.id}>• {cert.name}, {cert.year}</li>
                    ))}
                </ul>
            </section>
        </div>
    );

    const CreativeTemplate = () => (
        <div className="bg-white h-full flex">
            <aside className="w-1/3 bg-gray-900 text-white p-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold leading-tight mb-2">{resumeData.personal.name}</h1>
                    <p className="text-blue-400 font-medium">{resumeData.personal.title}</p>
                </div>
                <div className="space-y-4 text-sm text-gray-300 mb-8">
                    <div className="flex items-center gap-2"><IconMail size={16} /> {resumeData.personal.email}</div>
                    <div className="flex items-center gap-2"><IconPhone size={16} /> {resumeData.personal.phone}</div>
                    <div className="flex items-center gap-2"><IconMapPin size={16} /> {resumeData.personal.location}</div>
                </div>

                <div className="mb-8">
                    <h3 className="font-bold text-white uppercase tracking-widest border-b border-gray-700 pb-2 mb-4 text-xs">Skills</h3>
                    <div className="flex flex-wrap gap-2">
                        {resumeData.skills.map((skill, i) => (
                            <span key={i} className="bg-gray-800 px-2 py-1 rounded text-xs">{skill}</span>
                        ))}
                    </div>
                </div>

                <div>
                    <h3 className="font-bold text-white uppercase tracking-widest border-b border-gray-700 pb-2 mb-4 text-xs">Certifications</h3>
                    <ul className="space-y-3 text-sm text-gray-300">
                        {resumeData.certifications.map(cert => (
                            <li key={cert.id}>
                                <div className="font-medium text-white">{cert.name}</div>
                                <div className="text-xs opacity-70">{cert.year}</div>
                            </li>
                        ))}
                    </ul>
                </div>
            </aside>
            <main className="w-2/3 p-8 bg-gray-50 text-gray-800">
                <div className="mb-8">
                    <h3 className="font-bold text-gray-900 uppercase tracking-widest border-b-2 border-blue-500 pb-2 mb-6 text-sm">Experience</h3>
                    <div className="space-y-8">
                        {resumeData.experience.map(exp => (
                            <div key={exp.id} className="relative pl-6 border-l-2 border-gray-200">
                                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-500 border-4 border-white"></div>
                                <h4 className="font-bold text-gray-900 text-lg">{exp.role}</h4>
                                <div className="text-sm text-blue-600 font-bold mb-2">{exp.company} | {exp.duration}</div>
                                <p className="text-gray-600 text-sm leading-relaxed">{exp.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div>
                    <h3 className="font-bold text-gray-900 uppercase tracking-widest border-b-2 border-blue-500 pb-2 mb-6 text-sm">Projects</h3>
                    <div className="grid grid-cols-1 gap-6">
                        {resumeData.projects.map(proj => (
                            <div key={proj.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                                <div className="flex justify-between items-start mb-1">
                                    <h4 className="font-bold text-gray-900">{proj.name}</h4>
                                    <span className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded font-medium">{proj.link}</span>
                                </div>
                                <div className="text-xs text-gray-400 mb-2 font-mono">{proj.tech}</div>
                                <p className="text-gray-600 text-sm leading-relaxed">{proj.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );

    return (
        <div className="min-h-screen bg-[#F0F2F5] font-sans flex flex-col h-screen overflow-hidden">

            {/* TOOLBAR */}
            <header className="bg-white border-b border-gray-200 px-6 py-3 flex justify-between items-center z-10">
                <div className="flex items-center gap-2">
                    <h1 className="font-bold text-gray-800 text-lg">Resume<span className="text-blue-600">Builder</span></h1>
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-xs font-bold">BETA</span>
                </div>

                <div className="flex bg-gray-100 p-1 rounded-lg">
                    {['modern', 'classic', 'creative'].map(t => (
                        <button
                            key={t}
                            onClick={() => setTemplate(t)}
                            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all capitalize
                                ${template === t ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}
                        >
                            {t}
                        </button>
                    ))}
                </div>

                <div className="flex gap-2">
                    <button className="px-4 py-2 text-gray-600 bg-white border border-gray-200 hover:bg-gray-50 rounded-lg text-sm font-medium flex items-center gap-2">
                        <IconDeviceFloppy size={18} /> Save
                    </button>
                    <button onClick={handlePrint} className="px-4 py-2 text-white bg-blue-600 hover:bg-blue-700 rounded-lg text-sm font-medium flex items-center gap-2 shadow-sm">
                        <IconDownload size={18} /> Download PDF
                    </button>
                </div>
            </header>

            {/* MAIN WORKSPACE */}
            <div className="flex flex-1 overflow-hidden">

                {/* 👈 LEFT: WIZARD INPUT */}
                <div className="w-1/3 bg-white border-r border-gray-200 overflow-y-auto p-6 scrollbar-thin">
                    <h2 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
                        <IconUser size={20} className="text-blue-500" /> Personal Details
                    </h2>
                    <div className="space-y-4 mb-8">
                        <input
                            type="text" placeholder="Full Name"
                            value={resumeData.personal.name}
                            onChange={(e) => setResumeData({ ...resumeData, personal: { ...resumeData.personal, name: e.target.value } })}
                            className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                        />
                        <input
                            type="text" placeholder="Job Title"
                            value={resumeData.personal.title}
                            onChange={(e) => setResumeData({ ...resumeData, personal: { ...resumeData.personal, title: e.target.value } })}
                            className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                        />
                        <div className="grid grid-cols-2 gap-4">
                            <input
                                type="text" placeholder="Phone"
                                value={resumeData.personal.phone}
                                onChange={(e) => setResumeData({ ...resumeData, personal: { ...resumeData.personal, phone: e.target.value } })}
                                className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm"
                            />
                            <input
                                type="text" placeholder="Location"
                                value={resumeData.personal.location}
                                onChange={(e) => setResumeData({ ...resumeData, personal: { ...resumeData.personal, location: e.target.value } })}
                                className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm"
                            />
                        </div>
                    </div>

                    <h2 className="font-bold text-gray-900 mb-6 flex items-center gap-2 border-t pt-6">
                        <IconBriefcase size={20} className="text-blue-500" /> Experience
                    </h2>
                    <div className="space-y-6">
                        {resumeData.experience.map((exp, index) => (
                            <div key={exp.id} className="p-4 bg-gray-50 rounded-xl border border-gray-100 group">
                                <div className="space-y-3">
                                    <input
                                        type="text" placeholder="Role (e.g. Senior Dev)"
                                        value={exp.role}
                                        className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium"
                                    />
                                    <input
                                        type="text" placeholder="Company"
                                        value={exp.company}
                                        className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm"
                                    />
                                    <div className="relative">
                                        <textarea
                                            rows="4" placeholder="Describe your work..."
                                            value={exp.description}
                                            onChange={(e) => {
                                                const newExp = [...resumeData.experience];
                                                newExp[index].description = e.target.value;
                                                setResumeData({ ...resumeData, experience: newExp });
                                            }}
                                            className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm resize-none leading-relaxed"
                                        ></textarea>

                                        {/* ✨ AI ENHANCE BUTTON */}
                                        <button
                                            onClick={() => handleAIEnhance(exp.id)}
                                            disabled={isEnhancing}
                                            className="absolute bottom-2 right-2 flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-md text-xs font-bold shadow-md hover:shadow-lg transition-all disabled:opacity-70"
                                        >
                                            {isEnhancing ? (<span className="animate-pulse">Enhancing...</span>) : (
                                                <><IconWand size={12} /> AI Enhance</>
                                            )}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                        <button className="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 font-medium hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50 transition-colors flex items-center justify-center gap-2">
                            <IconPlus size={18} /> Add Position
                        </button>
                    </div>

                    <h2 className="font-bold text-gray-900 mb-6 flex items-center gap-2 border-t pt-6 mt-6">
                        <IconTemplate size={20} className="text-blue-500" /> Projects
                    </h2>
                    <div className="space-y-6">
                        {resumeData.projects.map((proj, index) => (
                            <div key={proj.id} className="p-4 bg-gray-50 rounded-xl border border-gray-100 group">
                                <div className="space-y-3">
                                    <input
                                        type="text" placeholder="Project Name"
                                        value={proj.name}
                                        className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium"
                                    />
                                    <div className="grid grid-cols-2 gap-3">
                                        <input
                                            type="text" placeholder="Tech Stack"
                                            value={proj.tech}
                                            className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm"
                                        />
                                        <input
                                            type="text" placeholder="Link (e.g. github.com/...)"
                                            value={proj.link}
                                            className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm"
                                        />
                                    </div>
                                    <textarea
                                        rows="3" placeholder="Project description..."
                                        value={proj.description}
                                        onChange={(e) => {
                                            const newProj = [...resumeData.projects];
                                            newProj[index].description = e.target.value;
                                            setResumeData({ ...resumeData, projects: newProj });
                                        }}
                                        className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm resize-none leading-relaxed"
                                    ></textarea>
                                </div>
                            </div>
                        ))}
                        <button className="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 font-medium hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50 transition-colors flex items-center justify-center gap-2">
                            <IconPlus size={18} /> Add Project
                        </button>
                    </div>

                    <h2 className="font-bold text-gray-900 mb-6 flex items-center gap-2 border-t pt-6 mt-6">
                        <IconSchool size={20} className="text-blue-500" /> Certifications
                    </h2>
                    <div className="space-y-4">
                        {resumeData.certifications.map(cert => (
                            <div key={cert.id} className="flex gap-2">
                                <input
                                    type="text" placeholder="Certificate Name"
                                    value={cert.name}
                                    className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm"
                                />
                                <input
                                    type="text" placeholder="Year"
                                    value={cert.year}
                                    className="w-20 px-3 py-2 border border-gray-200 rounded-lg text-sm"
                                />
                            </div>
                        ))}
                        <button className="text-sm text-blue-600 hover:underline flex items-center gap-1">
                            <IconPlus size={14} /> Add Certification
                        </button>
                    </div>
                </div>

                {/* 👉 RIGHT: LIVE PREVIEW */}
                <div className="flex-1 bg-gray-200 p-8 overflow-y-auto flex justify-center items-start">
                    <div className="bg-white shadow-2xl w-[210mm] min-h-[297mm] transition-all duration-300 origin-top scale-90 sm:scale-100">
                        {template === 'modern' && <ModernTemplate />}
                        {template === 'classic' && <ClassicTemplate />}
                        {template === 'creative' && <CreativeTemplate />}
                    </div>
                </div>

            </div>
        </div>
    );
}
