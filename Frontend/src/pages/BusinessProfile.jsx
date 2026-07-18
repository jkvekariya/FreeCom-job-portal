import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { CompanyInfo, Branding, AboutCompany, Culture, SocialLinks } from "../components/business-profile-forms"

const steps = [
  { id: 0, title: "Company Info", icon: "🏢" },
  { id: 1, title: "Branding", icon: "🎨" },
  { id: 2, title: "About Company", icon: "📖" },
  { id: 3, title: "Culture & Values", icon: "🌱" },
  { id: 4, title: "Social Links", icon: "🔗" },
]

const DRAFT_KEY = "company_profile_draft"
const FINAL_KEY = "company_profile"

export default function BusinessProfile() {
  const [step, setStep] = useState(0)
  const navigate = useNavigate()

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
  const DRAFT_KEY = `company_profile_draft_${companyId}`;
  const FINAL_KEY = `company_profile_${companyId}`;

  const [company, setCompany] = useState({
    name: "",
    industry: "",
    location: "",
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

  /* -------- LOAD DRAFT -------- */
  useEffect(() => {
    if (companyId) {
      const saved = localStorage.getItem(DRAFT_KEY)
      if (saved) setCompany(JSON.parse(saved))
    }
  }, [companyId])

  /* -------- AUTO SAVE DRAFT -------- */
  useEffect(() => {
    if (companyId) {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(company))
    }
  }, [company, companyId])

  const isLastStep = step === steps.length - 1

  const handleNext = () => {
    if (isLastStep) {
      localStorage.setItem(FINAL_KEY, JSON.stringify(company))
      navigate("/business-profile/view")
    } else {
      setStep(step + 1)
    }
  }

  return (
    <section className="bg-[#F5F6F8] min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-12">

        <h1 className="text-3xl font-bold text-[#0F1137] mb-2">
          Company Profile Setup
        </h1>
        <p className="text-[#AEB4C1] mb-10">
          Build a strong company presence to attract top talent
        </p>

        <div className="grid lg:grid-cols-4 gap-10">

          {/* SIDEBAR */}
          <aside className="bg-white rounded-xl shadow-sm p-6">
            {steps.map((s, i) => (
              <button
                key={s.id}
                onClick={() => setStep(i)}
                className={`w-full flex items-center gap-3 px-4 py-3 mb-2 rounded-lg transition
                  ${step === i
                    ? "bg-[#1A75E8] text-white"
                    : "hover:bg-[#F5F6F8]"
                  }`}
              >
                <span>{s.icon}</span>
                {s.title}
              </button>
            ))}

            <div className="mt-6">
              <div className="h-2 bg-[#F5F6F8] rounded">
                <div
                  className="h-2 bg-[#1A75E8] rounded transition-all"
                  style={{ width: `${((step + 1) / steps.length) * 100}%` }}
                />
              </div>
            </div>
          </aside>

          {/* MAIN */}
          <main className="lg:col-span-3 bg-white rounded-xl shadow-sm p-8 animate-fadeIn">

            {step === 0 && <CompanyInfo company={company} setCompany={setCompany} />}
            {step === 1 && <Branding company={company} setCompany={setCompany} />}
            {step === 2 && <AboutCompany company={company} setCompany={setCompany} />}
            {step === 3 && <Culture company={company} setCompany={setCompany} />}
            {step === 4 && <SocialLinks company={company} setCompany={setCompany} />}

            {/* NAV */}
            <div className="flex justify-between mt-10">
              <button
                disabled={step === 0}
                onClick={() => setStep(step - 1)}
                className="px-6 py-2 border rounded-md disabled:opacity-40"
              >
                Back
              </button>

              <button
                onClick={handleNext}
                className="px-6 py-2 bg-[#1A75E8] text-white rounded-md hover:opacity-90"
              >
                {isLastStep ? "Save Company Profile" : "Save & Continue"}
              </button>
            </div>

          </main>
        </div>
      </div>
    </section>
  )
}





