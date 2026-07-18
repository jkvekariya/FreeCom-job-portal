import { useState } from "react"

export function Personal({ profile, setProfile }) {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-1">Personal Details</h2>
                <p className="text-sm text-gray-500">Provide your basic personal information.</p>
            </div>

            {/* <div className="flex items-center gap-6 pb-6 border-b border-gray-100">
                <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center border border-gray-200 overflow-hidden relative group cursor-pointer">
                    {profile.avatar ? (
                        <img src={URL.createObjectURL(profile.avatar)} className="w-full h-full object-cover" />
                    ) : (
                        <span className="text-gray-400 text-2xl font-bold">{profile?.name?.charAt(0) || "U"}</span>
                    )}
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="text-white text-xs font-medium">Change</span>
                    </div>
                    <input
                        type="file"
                        accept="image/*"
                        className="absolute inset-0 opacity-0 cursor-pointer"
                        onChange={(e) =>
                            setProfile({ ...profile, avatar: e.target.files[0] })
                        }
                    />
                </div>
                <div>
                    <h3 className="font-medium text-gray-900">Profile Photo</h3>
                    <p className="text-xs text-gray-500 mt-1">Min 400x400px, PNG or JPG</p>
                </div>
            </div> */}

            <div className="grid gap-4">
                <Input
                    label="Full Name"
                    placeholder="e.g. John Doe"
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                />

                <Input
                    label="Email Address"
                    placeholder="e.g. john@example.com"
                    value={profile.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                />

                <div className="grid grid-cols-2 gap-4">
                    <Input
                        label="Location"
                        placeholder="e.g. New York, USA"
                        value={profile.location}
                        onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                    />
                    <Input
                        label="Phone Number"
                        placeholder="e.g. +1 234 567 8900"
                        value={profile.phone}
                        onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                        label="LinkedIn URL"
                        placeholder="e.g. https://linkedin.com/in/johndoe"
                        value={profile.linkedinUrl || ""}
                        onChange={(e) => setProfile({ ...profile, linkedinUrl: e.target.value })}
                    />
                    <Input
                        label="GitHub URL"
                        placeholder="e.g. https://github.com/johndoe"
                        value={profile.githubUrl || ""}
                        onChange={(e) => setProfile({ ...profile, githubUrl: e.target.value })}
                    />
                </div>
            </div>
        </div>
    )
}

export function Security() {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-1">Security</h2>
                <p className="text-sm text-gray-500">Manage your password and security settings.</p>
            </div>

            <div className="space-y-4">
                <Input label="New Password" type="password" placeholder="••••••••" />
                <Input label="Confirm Password" type="password" placeholder="••••••••" />
            </div>
        </div>
    )
}

export function Bio({ profile, setProfile }) {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-1">Professional Bio</h2>
                <p className="text-sm text-gray-500">A short headline about your current role or expertise.</p>
            </div>
            <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">Headline</label>
                <textarea
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all resize-none text-gray-700 bg-gray-50 focus:bg-white"
                    placeholder="e.g. Senior Frontend Engineer | React Specialist"
                    value={profile.bio}
                    onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                />
                <p className="text-xs text-gray-500 text-right">{profile?.bio?.length || 0}/120 characters</p>
            </div>
        </div>
    )
}

export function Skills({ profile, setProfile }) {
    const [input, setInput] = useState("")
    const [langInput, setLangInput] = useState("")

    const addSkill = (e) => {
        if (e.key === "Enter" && input.trim()) {
            e.preventDefault(); // Prevent modal closing if inside form
            if (!profile.skills.includes(input.trim())) {
                setProfile({
                    ...profile,
                    skills: [...profile.skills, input.trim()],
                })
            }
            setInput("")
        }
    }

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-1">Skills</h2>
                <p className="text-sm text-gray-500">Add skills to showcase your expertise.</p>
            </div>

            {/* <Input
                label="Add a Skill"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={addSkill}
                placeholder="Type and press Enter (e.g. React)"
            /> */}

            {/* <div className="flex flex-wrap gap-2 mt-2 content-start bg-gray-50 p-4 rounded-xl border border-gray-100">
                {(!profile.skills || profile.skills.length === 0) && (
                    <p className="text-gray-400 text-sm italic w-full text-center py-2">No skills added yet.</p>
                )}
                {profile.skills && profile.skills.map((skill, i) => (
                    <span
                        key={`skill-${i}`}
                        className="inline-flex items-center px-3 py-1.5 bg-white text-gray-700 rounded-lg text-sm font-medium border border-gray-200 shadow-sm group"
                    >
                        {skill}
                        <button
                            className="ml-2 text-gray-400 hover:text-red-500 transition-colors"
                            onClick={() =>
                                setProfile({
                                    ...profile,
                                    skills: profile.skills.filter((_, idx) => idx !== i),
                                })
                            }
                        >
                            ✕
                        </button>
                    </span>
                ))}
            </div> */}

            <div className="mt-6">
                <Input
                    label="Add a Programming Language"
                    value={langInput}
                    onChange={(e) => setLangInput(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter" && langInput.trim()) {
                            e.preventDefault();
                            const currentLangs = profile.languages || [];
                            if (!currentLangs.includes(langInput.trim())) {
                                setProfile({
                                    ...profile,
                                    languages: [...currentLangs, langInput.trim()],
                                })
                            }
                            setLangInput("")
                        }
                    }}
                    placeholder="Type and press Enter (e.g. JavaScript)"
                />

                <div className="flex flex-wrap gap-2 mt-2 content-start bg-indigo-50/30 p-4 rounded-xl border border-indigo-100/50">
                    {(!profile.languages || profile.languages.length === 0) && (
                        <p className="text-gray-400 text-sm italic w-full text-center py-2">No languages added yet.</p>
                    )}
                    {profile.languages && profile.languages.map((lang, i) => (
                        <span
                            key={`lang-${i}`}
                            className="inline-flex items-center px-3 py-1.5 bg-white text-indigo-700 rounded-lg text-sm font-medium border border-indigo-200 shadow-sm group"
                        >
                            {lang}
                            <button
                                className="ml-2 text-indigo-300 hover:text-red-500 transition-colors"
                                onClick={() =>
                                    setProfile({
                                        ...profile,
                                        languages: profile.languages.filter((_, idx) => idx !== i),
                                    })
                                }
                            >
                                ✕
                            </button>
                        </span>
                    ))}
                </div>
            </div>
        </div>
    )
}

export function Resume({ profile, setProfile }) {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-1">Resume</h2>
                <p className="text-sm text-gray-500">Upload your latest resume/CV.</p>
            </div>

            <div className="border-2 border-dashed border-gray-300 rounded-xl p-10 text-center hover:border-blue-500 hover:bg-blue-50/50 transition-all group relative">
                <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    onChange={(e) =>
                        setProfile({ ...profile, resume: e.target.files[0] })
                    }
                />
                <div className="flex flex-col items-center justify-center pointer-events-none">
                    <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <svg className="w-6 h-6 text-gray-400 group-hover:text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>
                    </div>
                    <p className="text-gray-900 font-medium">Click to upload or drag and drop</p>
                    <p className="text-sm text-gray-500 mt-1">PDF, DOC, DOCX (Max 10MB)</p>
                </div>
            </div>

            {profile.resume && (typeof profile.resume === "string" || profile.resume.name) && (
                <div className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-xl shadow-sm">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-red-50 text-red-600 rounded-lg flex items-center justify-center">
                            <span className="text-xs font-bold">PDF</span>
                        </div>
                        <div>
                            <p className="font-medium text-gray-900 text-sm truncate max-w-[150px]" title={profile.resumeName || (typeof profile.resume === "string" ? profile.resume.split('/').pop() : profile.resume.name)}>
                                {profile.resumeName || (typeof profile.resume === "string" ? profile.resume.split('/').pop() : profile.resume.name)}
                            </p>
                            <p className="text-xs text-gray-500">
                                {typeof profile.resume === "string" ? "Uploaded PDF" : (profile.resume.size ? `${Math.round(profile.resume.size / 1024)} KB` : "Saved File")}
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={() => setProfile({ ...profile, resume: null })}
                        className="text-gray-400 hover:text-red-500 p-2"
                    >
                        ✕
                    </button>
                </div>
            )}
        </div>
    )
}

export function About({ profile, setProfile }) {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-1">About</h2>
                <p className="text-sm text-gray-500">Briefly describe your professional journey and goals.</p>
            </div>
            <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">Description</label>
                <textarea
                    rows={8}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all resize-none text-gray-700 bg-gray-50 focus:bg-white"
                    placeholder="Tell us about yourself..."
                    value={profile.about}
                    onChange={(e) => setProfile({ ...profile, about: e.target.value })}
                />
            </div>
        </div>
    )
}

export function Experience({ profile, setProfile }) {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-1">Work Experience</h2>
                <p className="text-sm text-gray-500">Provide details about your past work and roles.</p>
            </div>
            <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">Experience</label>
                <textarea
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all resize-none text-gray-700 bg-gray-50 focus:bg-white"
                    placeholder="e.g. Frontend Engineer at TechCorp (2020 - 2023)..."
                    value={profile.experience || ""}
                    onChange={(e) => setProfile({ ...profile, experience: e.target.value })}
                />
            </div>
        </div>
    )
}

export function Education({ profile, setProfile }) {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-1">Education</h2>
                <p className="text-sm text-gray-500">Outline your academic background and degrees.</p>
            </div>
            <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">Details</label>
                <textarea
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all resize-none text-gray-700 bg-gray-50 focus:bg-white"
                    placeholder="e.g. B.S. in Computer Science from University of XYZ..."
                    value={profile.education || ""}
                    onChange={(e) => setProfile({ ...profile, education: e.target.value })}
                />
            </div>
        </div>
    )
}

export function Input({ label, className = "", ...props }) {
    return (
        <div className={`space-y-2 ${className}`}>
            {label && <label className="block text-sm font-semibold text-gray-700">{label}</label>}
            <input
                {...props}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all text-gray-900 placeholder:text-gray-400 bg-gray-50 focus:bg-white"
            />
        </div>
    )
}
