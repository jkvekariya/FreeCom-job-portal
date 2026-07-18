import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

/* ---------------- STEPS ---------------- */
const steps = [
  { id: 0, title: "Personal", icon: "👤" },
  { id: 1, title: "Security", icon: "🔒" },
  { id: 2, title: "Bio", icon: "✍️" },
  { id: 3, title: "Skills", icon: "🧠" },
  { id: 4, title: "Resume", icon: "📄" },
  { id: 5, title: "About", icon: "🙋" },
]

// Keys are now dynamically generated per user

export default function UserProfile() {
  const [step, setStep] = useState(0)
  const navigate = useNavigate()

  // Helper to get current user ID
  const getUserId = () => {
    const user = localStorage.getItem("user");
    if (user) {
      const u = JSON.parse(user);
      return u.id;
    }
    return null;
  };

  const userId = getUserId();
  const DRAFT_KEY = `user_profile_draft_${userId}`;
  const FINAL_KEY = `user_profile_${userId}`;

  const [profile, setProfile] = useState({
    name: "Vasurao",
    email: "vasu@example.com",
    headline: "Senior Frontend Engineer | React & Node.js Enthusiast",
    location: "Visakhapatnam, India",
    phone: "",
    bio: "Passionate developer with over 5 years of experience building scalable web applications.",
    skills: ["React", "Node.js", "Tailwind CSS"],
    experiences: [
      { id: 1, role: "Senior Frontend Engineer", company: "TechFlow Solutions", duration: "2023 - Present", description: "Leading the frontend team in rebuilding the core product dashboard using Next.js." }
    ],
    education: [],
    about: "",
    resume: null,
    avatar: null,
  })

  /* -------- LOAD DRAFT -------- */
  useEffect(() => {
    if (userId) {
      const saved = localStorage.getItem(DRAFT_KEY)
      if (saved) setProfile(JSON.parse(saved))
    }
  }, [userId])

  /* -------- AUTO SAVE DRAFT -------- */
  useEffect(() => {
    if (userId) {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(profile))
    }
  }, [profile, userId])

  const isLastStep = step === steps.length - 1

  const handleNext = () => {
    if (isLastStep) {
      localStorage.setItem(FINAL_KEY, JSON.stringify(profile))
      navigate("/profile/view")
    } else {
      setStep(step + 1)
    }
  }

  const handleSave = () => {
    localStorage.setItem(FINAL_KEY, JSON.stringify(profile))
    navigate("/profile/view")
  }

  return (
    <section className="bg-[#F5F6F8] min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="flex justify-between items-center mb-8 ">
          <p className="text-[#AEB4C1]  mb-2 ">
            <h1 className="text-3xl font-bold text-[#0F1137] mb-2">
              Profile Setup
            </h1>
            Complete your profile to get better job matches
          </p>
          <button
            onClick={handleSave}
            className="flex items-center justify-end  mb-1.5 px-6 py-2 bg-[#1A75E8] text-white rounded-md"
          >save
          </button>
        </div>

        <div className="grid lg:grid-cols-4 gap-10">

          {/* -------- SIDEBAR -------- */}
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

          {/* -------- CONTENT -------- */}
          <main className="lg:col-span-3 bg-white rounded-xl shadow-sm p-8">

            <AnimatedStep>
              {step === 0 && <Personal profile={profile} setProfile={setProfile} />}
              {step === 1 && <Security />}
              {step === 2 && <Bio profile={profile} setProfile={setProfile} />}
              {step === 3 && <Skills profile={profile} setProfile={setProfile} />}
              {step === 4 && <Resume profile={profile} setProfile={setProfile} />}
              {step === 5 && <About profile={profile} setProfile={setProfile} />}
            </AnimatedStep>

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
                {isLastStep ? "Save Profile" : "Save & Continue"}
              </button>
            </div>

          </main>
        </div>
      </div>
    </section>
  )
}

/* ---------------- COMPONENTS ---------------- */

function AnimatedStep({ children }) {
  return <div className="animate-fadeIn">{children}</div>
}

function Personal({ profile, setProfile }) {
  return (
    <>
      <h2 className="text-xl font-semibold mb-6">Personal Details</h2>

      <div className="flex gap-6 mb-6 items-center">
        {/* <div className="w-20 h-20 rounded-full bg-[#F5F6F8] overflow-hidden">
          {profile.avatar && (
            <img
              src={URL.createObjectURL(profile.avatar)}
              className="w-full h-full object-cover"
              alt="avatar"
            />
          )}
        </div> */}

        <input
          type="file"
          accept="image/*"
          onChange={(e) =>
            setProfile({ ...profile, avatar: e.target.files[0] })
          }
        />
      </div>

      <input
        className="input"
        placeholder="Full Name"
        value={profile.name}
        onChange={(e) => setProfile({ ...profile, name: e.target.value })}
      />

      <input
        className="input mt-3"
        placeholder="Email"
        value={profile.email}
        onChange={(e) => setProfile({ ...profile, email: e.target.value })}
      />

      <input
        className="input mt-3"
        placeholder="Location"
        value={profile.location}
        onChange={(e) => setProfile({ ...profile, location: e.target.value })}
      />

      <input
        className="input mt-3"
        placeholder="+91 9876543210"
        value={profile.phone}
        onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
      />
    </>
  )
}

function Security() {
  return (
    <>
      <h2 className="text-xl font-semibold mb-6">Security</h2>
      <div className="grid md:grid-cols-2 gap-6">
        <Input label="New Password" type="password" />
        <Input label="Confirm Password" type="password" />
      </div>
    </>
  )
}

function Bio({ profile, setProfile }) {
  return (
    <>
      <h2 className="text-xl font-semibold mb-6">Bio</h2>
      <textarea
        rows={5}
        className="w-full border rounded-lg px-4 py-3"
        placeholder="Write a short professional bio..."
        value={profile.bio}
        onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
      />
    </>
  )
}

function Skills({ profile, setProfile }) {
  const [input, setInput] = useState("")

  const addSkill = (e) => {
    if (e.key === "Enter" && input.trim()) {
      setProfile({
        ...profile,
        skills: [...profile.skills, input.trim()],
      })
      setInput("")
    }
  }

  return (
    <>
      <h2 className="text-xl font-semibold mb-4">Skills</h2>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={addSkill}
        className="input"
        placeholder="Press Enter to add skill"
      />

      <div className="flex flex-wrap gap-2 mt-4">
        {profile.skills.map((skill, i) => (
          <span
            key={i}
            className="px-3 py-1 bg-[#1A75E8]/10 text-[#1A75E8] rounded-full text-sm cursor-pointer"
            onClick={() =>
              setProfile({
                ...profile,
                skills: profile.skills.filter((_, idx) => idx !== i),
              })
            }
          >
            {skill} ✕
          </span>
        ))}
      </div>
    </>
  )
}

function Resume({ profile, setProfile }) {
  return (
    <>
      <h2 className="text-xl font-semibold mb-4">Resume</h2>

      <div className="border-2 border-dashed rounded-xl p-8 text-center">
        <input
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={(e) =>
            setProfile({ ...profile, resume: e.target.files[0] })
          }
        />

        {profile.resume && (
          <p className="mt-4 text-sm text-[#1A75E8]">
            {profile.resume.name} ({Math.round(profile.resume.size / 1024)} KB)
          </p>
        )}
      </div>
    </>
  )
}

function About({ profile, setProfile }) {
  return (
    <>
      <h2 className="text-xl font-semibold mb-6">About You</h2>
      <textarea
        rows={6}
        className="w-full border rounded-lg px-4 py-3"
        placeholder="What kind of jobs are you looking for?"
        value={profile.about}
        onChange={(e) => setProfile({ ...profile, about: e.target.value })}
      />
    </>
  )
}

function Input({ label, ...props }) {
  return (
    <div>
      <label className="block text-sm font-medium mb-2">{label}</label>
      <input
        {...props}
        className="w-full px-4 py-3 border rounded-lg outline-none"
      />
    </div>
  )
}
