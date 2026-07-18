import { useState, useEffect } from "react"
import Modal from "./Modal"
import { CompanyInfo, Branding, AboutCompany, Culture, SocialLinks } from "./business-profile-forms"

// Removed global FINAL_KEY

const steps = [
    { id: 0, title: "Company Info", icon: "🏢" },
    { id: 1, title: "Branding", icon: "🎨" },
    { id: 2, title: "About Company", icon: "📖" },
    { id: 3, title: "Culture & Values", icon: "🌱" },
    { id: 4, title: "Social Links", icon: "🔗" },
]

export default function EditBusinessProfileModal({ isOpen, onClose, initialStep = 0, onSave }) {
    const [activeStep, setActiveStep] = useState(initialStep)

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

    const [company, setCompany] = useState({
        name: "",
        industry: "",
        location: "",
        country: "",
        contactNumber: "",
        size: "",
        founded: "",
        website: "",
        about: "",
        culture: [],
        logo: null,
        cover: null,
        socials: {
            website: "",
            linkedin: "",
            twitter: "",
            github: "",
        },
    })
    const [showConfirm, setShowConfirm] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        if (isOpen && companyId) {
            setActiveStep(initialStep)
            const saved = localStorage.getItem(FINAL_KEY)
            if (saved) {
                setCompany(JSON.parse(saved))
            } else {
                const loggedCompany = localStorage.getItem("user");
                if (loggedCompany) {
                    const c = JSON.parse(loggedCompany);
                    setCompany((prev) => ({
                        ...prev,
                        name: c.name || "",
                        email: c.email || "",
                        location: c.location || "",
                        country: c.country || "",
                        contactNumber: c.contactNumber || "",
                        website: c.website || "",
                        socials: {
                            ...prev.socials,
                            website: c.website || ""
                        }
                    }));
                }
            }
        }
    }, [isOpen, initialStep, companyId])

    const handleSave = async () => {
        setIsSaving(true);
        try {
            // Retrieve company ID from logged user
            const loggedCompany = localStorage.getItem("user");
            let companyId = null;

            if (loggedCompany) {
                const c = JSON.parse(loggedCompany);
                companyId = c.id;
            }

            if (!companyId) {
                alert("Company tracking ID missing. Please log out and back in.");
                setIsSaving(false);
                return;
            }

            // Sync to backend Database
            const res = await fetch("http://localhost:4000/api/auth/update-company", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    companyId: companyId,
                    ...company
                }),
            });

            if (res.ok) {
                // Keep local storage up-to-date for fast UI reads
                localStorage.setItem(FINAL_KEY, JSON.stringify(company));
                alert("Profile updated successfully!");
                onSave && onSave();
                setShowConfirm(false);
                onClose();
            } else {
                alert("Failed to update profile.");
            }
        } catch (error) {
            console.error(error);
            alert("A network error occurred.");
        } finally {
            setIsSaving(false);
        }
    }

    const renderStep = () => {
        switch (activeStep) {
            case 0: return <CompanyInfo company={company} setCompany={setCompany} />
            case 1: return <Branding company={company} setCompany={setCompany} />
            case 2: return <AboutCompany company={company} setCompany={setCompany} />
            case 3: return <Culture company={company} setCompany={setCompany} />
            case 4: return <SocialLinks company={company} setCompany={setCompany} />
            default: return null
        }
    }

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Edit Company Profile" maxWidth="max-w-5xl">
            <div className="flex flex-col md:flex-row gap-6">
                {/* Sidebar */}
                <aside className="w-full md:w-1/4 flex md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-2 md:pb-0">
                    {steps.map((s) => (
                        <button
                            key={s.id}
                            onClick={() => setActiveStep(s.id)}
                            className={`px-4 py-2 rounded-lg text-sm text-left whitespace-nowrap transition-colors
                ${activeStep === s.id
                                    ? "bg-[#1A75E8] text-white"
                                    : "hover:bg-gray-100 text-gray-600"
                                }`}
                        >
                            <span className="mr-2">{s.icon}</span>
                            {s.title}
                        </button>
                    ))}
                </aside>

                {/* Content */}
                <main className="flex-1 min-w-0">
                    {renderStep()}

                    <div className="mt-8 flex justify-end gap-3 pt-4 border-t">
                        <button
                            onClick={onClose}
                            className="px-4 py-2 border rounded-lg text-sm hover:bg-gray-50"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={() => setShowConfirm(true)}
                            className="px-4 py-2 bg-[#1A75E8] text-white rounded-lg text-sm hover:bg-[#1557b0]"
                        >
                            Save Changes
                        </button>
                    </div>
                </main>
            </div>

            {/* CONFIRMATION OVERLAY */}
            {showConfirm && (
                <div className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm flex items-center justify-center animate-in fade-in duration-200">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden animate-in zoom-in-95 duration-200">
                        <div className="p-6 text-center">
                            <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                                🏢
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Update Company Profile?</h3>
                            <p className="text-sm text-gray-500">
                                This will update your public company page. Are you sure you want to proceed?
                            </p>
                        </div>
                        <div className="flex border-t border-gray-100 bg-gray-50">
                            <button
                                onClick={() => setShowConfirm(false)}
                                className="flex-1 py-4 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
                            >
                                Cancel
                            </button>
                            <div className="w-px bg-gray-200" />
                            <button
                                onClick={handleSave}
                                disabled={isSaving}
                                className="flex-1 py-4 text-sm font-bold text-blue-600 hover:text-blue-700 hover:bg-blue-50/50 transition-colors disabled:opacity-50"
                            >
                                {isSaving ? "Saving..." : "Confirm Save"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </Modal>
    )
}
