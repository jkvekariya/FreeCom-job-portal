import { useState } from "react"

export function CompanyInfo({ company, setCompany }) {
    return (
        <>
            <h2 className="text-2xl font-semibold mb-1">Company Information</h2>
            <p className="text-[#AEB4C1] mb-8">
                Basic details about your company that candidates will see
            </p>

            <div className="grid md:grid-cols-2 gap-6">
                <Field label="Company Name" placeholder="Google Inc." value={company.name}
                    onChange={v => setCompany({ ...company, name: v })} />

                <Field label="Industry" placeholder="Technology, SaaS" value={company.industry}
                    onChange={v => setCompany({ ...company, industry: v })} />

                <Field label="Location (City/State)" placeholder="Remote / Silicon Valley" value={company.location}
                    onChange={v => setCompany({ ...company, location: v })} />

                <Field label="Country" placeholder="USA / India / UK" value={company.country}
                    onChange={v => setCompany({ ...company, country: v })} />

                <Field label="Company Size" placeholder="10–50 employees" value={company.size}
                    onChange={v => setCompany({ ...company, size: v })} />

                <Field label="Contact Number" placeholder="+1 234 567 8900" value={company.contactNumber}
                    onChange={v => setCompany({ ...company, contactNumber: v })} />

                <Field label="Founded Year" placeholder="2019" value={company.founded}
                    onChange={v => setCompany({ ...company, founded: v })} />

                <Field label="Website" placeholder="https://company.com" value={company.website}
                    onChange={v => setCompany({ ...company, website: v })} />
            </div>
        </>
    )
}


export function Branding({ company, setCompany }) {
    return (
        <>
            <h2 className="text-2xl font-semibold mb-1">Branding</h2>
            <p className="text-[#AEB4C1] mb-8">
                Upload your brand assets to make your company stand out
            </p>

            <div className="grid md:grid-cols-2 gap-8">

                {/* LOGO */}
                <div className="bg-[#F5F6F8] rounded-xl p-6 text-center">
                    <p className="font-medium mb-4">Company Logo</p>

                    <div className="w-28 h-28 mx-auto rounded-full bg-white flex items-center justify-center overflow-hidden">
                        {company.logo ? (
                            <img
                                src={URL.createObjectURL(company.logo)}
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <span className="text-[#AEB4C1]">Logo</span>
                        )}
                    </div>

                    <input
                        type="file"
                        accept="image/*"
                        className="mt-4"
                        onChange={e => setCompany({ ...company, logo: e.target.files[0] })}
                    />
                </div>

                {/* COVER */}
                <div className="bg-[#F5F6F8] rounded-xl p-6">
                    <p className="font-medium mb-4">Cover Image</p>

                    <div className="h-32 rounded-lg bg-white flex items-center justify-center overflow-hidden">
                        {company.cover ? (
                            <img
                                src={URL.createObjectURL(company.cover)}
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <span className="text-[#AEB4C1]">Cover Image</span>
                        )}
                    </div>

                    <input
                        type="file"
                        accept="image/*"
                        className="mt-4"
                        onChange={e => setCompany({ ...company, cover: e.target.files[0] })}
                    />
                </div>

            </div>
        </>
    )
}


export function AboutCompany({ company, setCompany }) {
    return (
        <>
            <h2 className="text-2xl font-semibold mb-1">About Your Company</h2>
            <p className="text-[#AEB4C1] mb-6">
                Tell candidates who you are, what you do, and why they should join you
            </p>

            <textarea
                rows={8}
                className="w-full border rounded-xl px-4 py-4 leading-relaxed"
                placeholder="We are a fast-growing remote-first company building products that impact millions..."
                value={company.about}
                onChange={e => setCompany({ ...company, about: e.target.value })}
            />

            <p className="text-sm text-[#AEB4C1] mt-3">
                Tip: Include mission, vision, and what makes your company unique
            </p>
        </>
    )
}



export function Culture({ company, setCompany }) {
    const [value, setValue] = useState("")

    const addValue = (e) => {
        if (e.key === "Enter" && value.trim()) {
            setCompany({
                ...company,
                culture: [...(company.culture || []), value.trim()],
            })
            setValue("")
        }
    }

    return (
        <>
            <h2 className="text-2xl font-semibold mb-1">Culture & Values</h2>
            <p className="text-[#AEB4C1] mb-6">
                What values define your workplace?
            </p>

            <input
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={addValue}
                className="w-full border rounded-lg px-4 py-3"
                placeholder="Press Enter to add value (e.g. Transparency)"
            />

            <div className="flex flex-wrap gap-2 mt-4">
                {(company.culture || []).map((v, i) => (
                    <span
                        key={i}
                        onClick={() =>
                            setCompany({
                                ...company,
                                culture: company.culture.filter((_, idx) => idx !== i),
                            })
                        }
                        className="px-4 py-1 rounded-full bg-[#1A75E8]/10 text-[#1A75E8] text-sm cursor-pointer"
                    >
                        {v} ✕
                    </span>
                ))}
            </div>

            <p className="text-sm text-[#AEB4C1] mt-4">
                Examples: Remote-first, Ownership, Transparency, Work-life balance
            </p>
        </>
    )
}


export function SocialLinks({ company, setCompany }) {
    return (
        <>
            <h2 className="text-2xl font-semibold mb-1">Social Links</h2>
            <p className="text-[#AEB4C1] mb-8">
                Help candidates learn more about your company online
            </p>

            <div className="grid md:grid-cols-2 gap-6">

                <SocialField
                    label="Company Website"
                    placeholder="https://company.com"
                    icon="🌐"
                    value={company.socials?.website || ""}
                    onChange={(v) =>
                        setCompany({
                            ...company,
                            socials: { ...company.socials, website: v },
                        })
                    }
                />

                <SocialField
                    label="LinkedIn"
                    placeholder="https://linkedin.com/company/yourcompany"
                    icon="🔗"
                    value={company.socials?.linkedin || ""}
                    onChange={(v) =>
                        setCompany({
                            ...company,
                            socials: { ...company.socials, linkedin: v },
                        })
                    }
                />

                <SocialField
                    label="Twitter / X"
                    placeholder="https://x.com/yourcompany"
                    icon="🐦"
                    value={company.socials?.twitter || ""}
                    onChange={(v) =>
                        setCompany({
                            ...company,
                            socials: { ...company.socials, twitter: v },
                        })
                    }
                />

                <SocialField
                    label="GitHub"
                    placeholder="https://github.com/yourcompany"
                    icon="💻"
                    value={company.socials?.github || ""}
                    onChange={(v) =>
                        setCompany({
                            ...company,
                            socials: { ...company.socials, github: v },
                        })
                    }
                />
            </div>

            <p className="text-sm text-[#AEB4C1] mt-6">
                These links will be visible on your public company profile.
            </p>
        </>
    )
}

function SocialField({ label, icon, value, onChange, placeholder }) {
    return (
        <div>
            <label className="block text-sm font-medium mb-2">{label}</label>

            <div className="flex items-center gap-3 border rounded-lg px-4 py-3 bg-white">
                <span className="text-lg">{icon}</span>
                <input
                    value={value}
                    placeholder={placeholder}
                    onChange={(e) => onChange(e.target.value)}
                    className="w-full outline-none text-sm"
                />
            </div>
        </div>
    )
}


function Field({ label, value, onChange, placeholder }) {
    return (
        <div>
            <label className="block text-sm font-medium mb-2">{label}</label>
            <input
                value={value}
                placeholder={placeholder}
                onChange={(e) => onChange(e.target.value)}
                className="w-full px-4 py-3 border rounded-lg outline-none"
            />
        </div>
    )
}
