import { useEffect, useState } from "react"
import { Personal, Security, Bio, Skills, Resume, About, Experience, Education } from "./user-profile-forms"

const steps = [
  { id: 0, title: "Personal", icon: "👤" },
  { id: 1, title: "Security", icon: "🔒" },
  { id: 2, title: "Bio", icon: "✍️" },
  { id: 3, title: "Skills", icon: "🧠" },
  { id: 4, title: "Resume", icon: "📄" },
  { id: 5, title: "About", icon: "🙋" },
  { id: 6, title: "Experience", icon: "💼" },
  { id: 7, title: "Education", icon: "🎓" },
]

export default function EditProfileModal({ onClose, initialStep = 0, isOpen = true, onSave }) {
  const [step, setStep] = useState(initialStep)
  const [profile, setProfile] = useState(() => {
    let baseProfile = null;
    const loggedUser = localStorage.getItem("user");
    let u = loggedUser ? JSON.parse(loggedUser) : null;

    const savedProfile = u ? localStorage.getItem(`user_profile_${u.id}`) : null;
    if (savedProfile) {
      baseProfile = JSON.parse(savedProfile);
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
    } else {
      baseProfile = {};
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

  const [showConfirm, setShowConfirm] = useState(false);

  // Removed auto-save useEffect
  // useEffect(() => {
  //   localStorage.setItem("user_profile", JSON.stringify(profile))
  // }, [profile])

  const handleSave = async () => {
    let profileToSave = { ...profile };
    const loggedUser = localStorage.getItem("user");
    const u = loggedUser ? JSON.parse(loggedUser) : null;

    if (!u || !u.id) return;

    try {
      const formData = new FormData();
      formData.append("userId", u.id);
      formData.append("name", profileToSave.name);
      formData.append("location", profileToSave.location);
      formData.append("phone", profileToSave.phone);
      formData.append("about", profileToSave.about);
      formData.append("experience", profileToSave.experience);
      formData.append("education", profileToSave.education);
      formData.append("programmingLanguages", Array.isArray(profileToSave.languages) ? profileToSave.languages.join(", ") : "");

      if (profileToSave.resume instanceof File) {
        formData.append("resume", profileToSave.resume);
      }

      const response = await fetch("http://localhost:4000/api/auth/update-profile", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        const data = await response.json();
        const updatedUser = data.user;

        // Update profile state with server data
        profileToSave.resume = updatedUser.resumeUrl;
        profileToSave.resumeName = updatedUser.resumeName;

        // Sync local user object
        const newUserData = {
          ...u,
          name: updatedUser.userName,
          location: updatedUser.location,
          phone: updatedUser.phone,
          about: updatedUser.about,
          experience: updatedUser.experience,
          education: updatedUser.education,
          programmingLanguages: updatedUser.programmingLanguages,
          resumeUrl: updatedUser.resumeUrl,
          resumeName: updatedUser.resumeName
        };
        localStorage.setItem("user", JSON.stringify(newUserData));
        localStorage.setItem(`user_profile_${u.id}`, JSON.stringify(profileToSave));

        alert("Profile updated successfully!");
        if (onSave) onSave();
        onClose();
      } else {
        alert("Failed to update profile on server.");
      }
      setShowConfirm(false);
    } catch (error) {
      console.error("Error saving profile:", error);
      alert("An error occurred while saving profile.");
      setShowConfirm(false);
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center">

      <div className="bg-white w-[90%] max-w-5xl rounded-xl shadow-xl overflow-hidden flex">

        {/* SIDEBAR */}
        <aside className="w-64 border-r p-6 bg-[#F5F6F8]">
          <h3 className="font-semibold mb-6">Edit Profile</h3>

          {steps.map((s, i) => (
            <button
              key={s.id}
              onClick={() => setStep(i)}
              className={`w-full flex gap-3 px-4 py-3 rounded-lg text-sm mb-2
                ${step === i
                  ? "bg-[#1A75E8] text-white"
                  : "hover:bg-white"
                }`}
            >
              {s.icon} {s.title}
            </button>
          ))}
        </aside>

        {/* CONTENT */}
        <main className="flex-1 p-8 overflow-y-auto max-h-[80vh]">
          {/* HEADER WITH SAVE BUTTON */}
          <div className="flex justify-between items-center mb-6 border-b pb-4">
            <h2 className="text-xl font-bold text-gray-800">{steps[step].title}</h2>
          </div>

          {step === 0 && <Personal profile={profile} setProfile={setProfile} />}
          {step === 1 && <Security />}
          {step === 2 && <Bio profile={profile} setProfile={setProfile} />}
          {step === 3 && <Skills profile={profile} setProfile={setProfile} />}
          {step === 4 && <Resume profile={profile} setProfile={setProfile} />}
          {step === 5 && <About profile={profile} setProfile={setProfile} />}
          {step === 6 && <Experience profile={profile} setProfile={setProfile} />}
          {step === 7 && <Education profile={profile} setProfile={setProfile} />}

          {/* ACTIONS */}
          <div className="flex justify-between mt-10">
            <button
              onClick={onClose}
              className="px-6 py-2 border rounded-md"
            >
              Close
            </button>

            <button
              onClick={() => setShowConfirm(true)}
              className="px-5 py-2 bg-[#1A75E8] text-white rounded-lg text-sm font-medium hover:bg-[#1557B0] transition-colors"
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
                💾
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Save Profile Changes?</h3>
              <p className="text-sm text-gray-500">
                Are you sure you want to apply these updates to your public profile?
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
                className="flex-1 py-4 text-sm font-bold text-blue-600 hover:text-blue-700 hover:bg-blue-50/50 transition-colors"
              >
                Yes, Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
