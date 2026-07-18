import { useState } from "react";
import { useNavigate, Link } from "react-router-dom"
import Snowfall from "react-snowfall"
import picture from '../assets/loginfrecom.jpg';
import { Input } from "./ui/input";
import {
  NativeSelect,
  NativeSelectOption,
} from "./ui/native-select";
import { useToast } from "@/context/ToastContext";
// import { InputGroup } from "./ui/input-group";
// import { Popover, PopoverContent, PopoverTrigger } from "./ui/input-group";
// import { IconInfoCircle, IconStar } from "@tabler/icons-react";

export default function Register() {
  const navigate = useNavigate()
  const toast = useToast()
  const [currentStep, setCurrentStep] = useState(1)
  const [form, setForm] = useState({
    role: "user",
    companyName: "",
    userName: "",
    email: "",
    password: "",
    education: "",
    resume: null, // Storing file object
    position: "",
    programmingLanguages: "",
    currentCompany: "", // If they are already working
    website: "", // Company specific
    otherUrls: "", // Company specific
    location: "", // Company specific
    contactNumber: "", // Company specific
    agree: false,
  })

  // Handlers
  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target
    if (type === "file") {
      setForm({ ...form, [name]: files[0] })
    } else {
      setForm({
        ...form,
        [name]: type === "checkbox" ? checked : value,
      })
    }
  }


  const handleBack = () => {
    setCurrentStep((prev) => prev - 1)
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (currentStep < 4) {
      let isValid = true;
      if (currentStep === 1) {
        if (form.role === "user" && !form.userName.trim()) {
          toast.error("User Name is required");
          isValid = false;
        } else if (form.role === "company" && !form.companyName.trim()) {
          toast.error("Company Name is required");
          isValid = false;
        }
        if (isValid && !form.email.trim()) {
          toast.error("Email is required");
          isValid = false;
        } else if (isValid && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
          toast.error("Please enter a valid email format");
          isValid = false;
        }
        if (isValid && !form.password.trim()) {
          toast.error("Password is required");
          isValid = false;
        } else if (isValid && form.password.length < 6) {
          toast.error("Password must be at least 6 characters long");
          isValid = false;
        }
      } else if (currentStep === 2) {
        if (form.role === 'user' && !form.resume) {
          toast.error("Please upload your resume");
          isValid = false;
        } else if (form.role === 'user' && !form.education.trim()) {
          toast.error("Education details are required");
          isValid = false;
        } else if (form.role === 'company' && !form.website.trim()) {
          toast.error("Company Website is required");
          isValid = false;
        }
      } else if (currentStep === 3) {
        if (form.role === 'user' && !form.position.trim()) {
          toast.error("Current Position is required");
          isValid = false;
        } else if (form.role === 'user' && !form.programmingLanguages.trim()) {
          toast.error("Programming Languages are required");
          isValid = false;
        } else if (form.role === 'company' && !form.location.trim()) {
          toast.error("Headquarters Location is required");
          isValid = false;
        } else if (form.role === 'company' && !form.contactNumber.trim()) {
          toast.error("Contact Number is required");
          isValid = false;
        }
      }

      if (isValid) {
        setCurrentStep((prev) => prev + 1);
      }
    } else {
      if (!form.agree) {
        toast.error("You must agree to the Terms and Privacy Policy");
        return;
      }

      try {
        let endpoint = "";
        let body;
        let headers = {};

        if (form.role === "user") {
          endpoint = "http://localhost:4000/api/auth/register-user";
          const formData = new FormData();
          formData.append("userName", form.userName);
          formData.append("email", form.email);
          formData.append("password", form.password);
          formData.append("education", form.education);
          formData.append("position", form.position);
          formData.append("programmingLanguages", form.programmingLanguages);
          formData.append("currentCompany", form.currentCompany);
          if (form.resume) {
            formData.append("resume", form.resume);
          }
          body = formData;
          // When using FormData, let the browser set the Content-Type header
        } else {
          endpoint = "http://localhost:4000/api/auth/register-company";
          body = JSON.stringify({
            companyName: form.companyName,
            email: form.email,
            password: form.password,
            website: form.website,
            otherUrls: form.otherUrls,
            location: form.location,
            country: form.country,
            contactNumber: form.contactNumber,
          });
          headers = { "Content-Type": "application/json" };
        }

        const response = await fetch(endpoint, {
          method: "POST",
          headers,
          body,
        });

        const data = await response.json();

        if (response.ok) {
          toast.success(data.message || "Registration successful! Welcome to FreCom.");
          navigate("/login");
        } else {
          toast.error(data.error || "Registration failed. Please check your details.");
        }
      } catch (error) {
        console.error("Registration error:", error);
        toast.error("An error occurred during registration. Please try again later.");
      }
    }
  };

  // Render Steps
  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-5 animate-fadeIn">
            <div className="grid grid-cols-2 gap-4 mb-8">
              <button
                type="button"
                onClick={() => setForm({ ...form, role: "user" })}
                className={`relative flex flex-col items-center p-4 rounded-xl border-2 transition-all duration-300 overflow-hidden group ${form.role === "user"
                  ? "border-[#1A75E8] bg-blue-50/30"
                  : "border-gray-100 bg-white hover:border-[#1A75E8]/30 hover:shadow-sm"
                  }`}
              >
                {form.role === "user" && (
                  <div className="absolute top-3 right-3 text-[#1A75E8] animate-in zoom-in fade-in duration-300">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 transition-colors duration-300 ${form.role === "user" ? "bg-blue-100 text-[#1A75E8]" : "bg-gray-100 text-gray-400 group-hover:bg-blue-50 group-hover:text-[#1A75E8]"
                  }`}>
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <span className={`font-semibold text-sm ${form.role === "user" ? "text-gray-900" : "text-gray-500 group-hover:text-gray-900"}`}>Job Seeker</span>
              </button>

              <button
                type="button"
                onClick={() => setForm({ ...form, role: "company" })}
                className={`relative flex flex-col items-center p-4 rounded-xl border-2 transition-all duration-300 overflow-hidden group ${form.role === "company"
                  ? "border-[#1A75E8] bg-blue-50/30"
                  : "border-gray-100 bg-white hover:border-[#1A75E8]/30 hover:shadow-sm"
                  }`}
              >
                {form.role === "company" && (
                  <div className="absolute top-3 right-3 text-[#1A75E8] animate-in zoom-in fade-in duration-300">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 transition-colors duration-300 ${form.role === "company" ? "bg-blue-100 text-[#1A75E8]" : "bg-gray-100 text-gray-400 group-hover:bg-blue-50 group-hover:text-[#1A75E8]"
                  }`}>
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <span className={`font-semibold text-sm ${form.role === "company" ? "text-gray-900" : "text-gray-500 group-hover:text-gray-900"}`}>Company</span>
              </button>
            </div>

            {form.role === "user" ? (
              <div className="space-y-2">
                <label className="text-sm font-semibold text-[#344054]">User Name</label>
                <Input
                  name="userName"
                  value={form.userName}
                  onChange={handleChange}
                  placeholder="John Doe"
                  // className="w-full px-4 py-3 border border-[#d0d5dd] rounded-lg focus:ring-2 focus:ring-[#1A75E8] focus:border-[#1A75E8] outline-none"
                  required
                />
              </div>
            ) : (
              <div className="space-y-2">
                <label className="text-sm font-semibold text-[#344054]">Company Name</label>
                <Input
                  name="companyName"
                  value={form.companyName}
                  onChange={handleChange}
                  placeholder="Acme Corp"
                  // className="w-full px-4 py-3 border border-[#d0d5dd] rounded-lg focus:ring-2 focus:ring-[#1A75E8] focus:border-[#1A75E8] outline-none"
                  required
                />
              </div>
            )}

            <div className="space-y-2">
              <label className="text-sm font-semibold text-[#344054]">Email Address</label>
              <Input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full px-4 py-3 border border-[#d0d5dd] rounded-lg focus:ring-2 focus:ring-[#1A75E8] focus:border-[#1A75E8] outline-none"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-[#344054]">Password</label>
              <Input
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full px-4 py-3 border border-[#d0d5dd] rounded-lg focus:ring-2 focus:ring-[#1A75E8] focus:border-[#1A75E8] outline-none"
                required
              />
            </div>
          </div>
        )

      case 2:
        // User: Resume & Education
        // Company: Website & Other URLs
        if (form.role === 'user') {
          return (
            <div className="space-y-5 animate-fadeIn">
              <h3 className="text-lg font-bold text-[#0F1137] mb-2">Resume & Education</h3>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-[#344054]">Education Details</label>
                <textarea
                  name="education"
                  value={form.education}
                  onChange={handleChange}
                  placeholder="e.g. B.Tech in Computer Science from XYZ University..."
                  rows={4}
                  className="w-full px-4 py-3 border border-[#d0d5dd] rounded-lg focus:ring-2 focus:ring-[#1A75E8] focus:border-[#1A75E8] outline-none resize-none"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-[#344054]">Upload Resume</label>
                <div className="border-2 border-dashed border-[#d0d5dd] rounded-lg p-6 text-center hover:bg-gray-50 transition cursor-pointer relative">
                  <Input
                    type="file"
                    name="resume"
                    onChange={handleChange}
                    // className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    accept=".pdf,.doc,.docx"
                  />
                  <div className="text-[#64748b]">
                    {form.resume ? (
                      <span className="text-[#1A75E8] font-medium">{form.resume.name}</span>
                    ) : (
                      <span>Click to upload or drag and drop<br /><span className="text-xs">PDF, DOC up to 5MB</span></span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )
        } else {
          return (
            <div className="space-y-5 animate-fadeIn">
              <h3 className="text-lg font-bold text-[#0F1137] mb-2">Online Presence</h3>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-[#344054]">Company Website</label>
                <Input
                  name="website"
                  value={form.website}
                  onChange={handleChange}
                  placeholder="https://example.com"
                // className="w-full px-4 py-3 border border-[#d0d5dd] rounded-lg focus:ring-2 focus:ring-[#1A75E8] focus:border-[#1A75E8] outline-none"
                />
              </div>
              {/* <InputGroup className="[--radius:9999px]">
                <Popover>
                  <PopoverTrigger asChild>
                    <InputGroupAddon>
                      <InputGroupButton variant="secondary" size="icon-xs">
                        <IconInfoCircle />
                      </InputGroupButton>
                    </InputGroupAddon>
                  </PopoverTrigger>
                  <PopoverContent
                    align="start"
                    className="flex flex-col gap-1 rounded-xl text-sm"
                  >
                    <p className="font-medium">Your connection is not secure.</p>
                    <p>You should not enter any sensitive information on this site.</p>
                  </PopoverContent>
                </Popover>
                <InputGroupAddon className="text-muted-foreground pl-1.5">
                  https://
                </InputGroupAddon>
                <InputGroupInput id="input-secure-19" />
                <InputGroupAddon align="inline-end">
                  <InputGroupButton
                    onClick={() => setIsFavorite(!isFavorite)}
                    size="icon-xs"
                  >
                    <IconStar
                      data-favorite={isFavorite}
                      className="data-[favorite=true]:fill-blue-600 data-[favorite=true]:stroke-blue-600"
                    />
                  </InputGroupButton>
                </InputGroupAddon>
              </InputGroup> */}

              <div className="space-y-2">
                <label className="text-sm font-semibold text-[#344054]">Other URLs</label>
                <Input
                  name="otherUrls"
                  value={form.otherUrls}
                  onChange={handleChange}
                  placeholder="LinkedIn, Portfolio, etc."
                // className="w-full px-4 py-3 border border-[#d0d5dd] rounded-lg focus:ring-2 focus:ring-[#1A75E8] focus:border-[#1A75E8] outline-none"
                />
              </div>
            </div>
          )
        }

      case 3:
        // User: Professional Details
        // Company: Location & Contact
        if (form.role === 'user') {
          return (
            <div className="space-y-5 animate-fadeIn">
              <h3 className="text-lg font-bold text-[#0F1137] mb-2">Professional Details</h3>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-[#344054]">Current Position</label>
                <Input
                  name="position"
                  value={form.position}
                  onChange={handleChange}
                  placeholder="e.g. Frontend Developer"
                // className="w-full px-4 py-3 border border-[#d0d5dd] rounded-lg focus:ring-2 focus:ring-[#1A75E8] focus:border-[#1A75E8] outline-none"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-[#344054]">Programming Languages</label>
                <Input
                  name="programmingLanguages"
                  value={form.programmingLanguages}
                  onChange={handleChange}
                  placeholder="e.g. JavaScript, Python, Java"
                // className="w-full px-4 py-3 border border-[#d0d5dd] rounded-lg focus:ring-2 focus:ring-[#1A75E8] focus:border-[#1A75E8] outline-none"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-[#344054]">Current Company (Optional)</label>
                <Input
                  name="currentCompany"
                  value={form.currentCompany}
                  onChange={handleChange}
                  placeholder="If currently employed..."
                // className="w-full px-4 py-3 border border-[#d0d5dd] rounded-lg focus:ring-2 focus:ring-[#1A75E8] focus:border-[#1A75E8] outline-none"
                />
              </div>
            </div>
          )
        } else {
          return (
            <div className="space-y-5 animate-fadeIn">
              <h3 className="text-lg font-bold text-[#0F1137] mb-2">Contact Details</h3>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-[#344054]">Headquarters Location</label>
                <Input
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="City, Country"
                // className="w-full px-4 py-3 border border-[#d0d5dd] rounded-lg focus:ring-2 focus:ring-[#1A75E8] focus:border-[#1A75E8] outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-[#344054]">Country</label>
                <NativeSelect>
                  <NativeSelectOption value="">Select Country</NativeSelectOption>
                  <NativeSelectOption value="india">india</NativeSelectOption>
                  <NativeSelectOption value="germany">germany</NativeSelectOption>
                  <NativeSelectOption value="canada">canada</NativeSelectOption>
                  <NativeSelectOption value="usa">usa</NativeSelectOption>
                </NativeSelect>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-[#344054]">Contact Number</label>
                <Input
                  name="contactNumber"
                  value={form.contactNumber}
                  onChange={handleChange}
                  placeholder="+1 (555) 000-0000"
                // className="w-full px-4 py-3 border border-[#d0d5dd] rounded-lg focus:ring-2 focus:ring-[#1A75E8] focus:border-[#1A75E8] outline-none"
                />
              </div>
            </div>
          )
        }

      case 4: // Summary & Confirm
        return (
          <div className="space-y-5 animate-fadeIn">
            <h3 className="text-lg font-bold text-[#0F1137] mb-4">Confirm Details</h3>

            <div className="bg-gray-50 p-4 rounded-lg space-y-3 text-sm border border-gray-100">
              <div className="flex justify-between border-b pb-2">
                <span className="text-gray-500">Role</span>
                <span className="font-medium text-gray-900 capitalize">{form.role}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-gray-500">Name</span>
                <span className="font-medium text-gray-900">{form.role === 'user' ? form.userName : form.companyName}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="text-gray-500">Email</span>
                <span className="font-medium text-gray-900">{form.email}</span>
              </div>

              {form.role === 'user' && (
                <>
                  <div className="flex justify-between border-b pb-2">
                    <span className="text-gray-500">Education</span>
                    <span className="font-medium text-gray-900 truncate max-w-[50%]">{form.education || "-"}</span>
                  </div>
                  <div className="flex justify-between border-b pb-2">
                    <span className="text-gray-500">Position</span>
                    <span className="font-medium text-gray-900">{form.position || "-"}</span>
                  </div>
                </>
              )}
              {form.role === 'company' && (
                <>
                  <div className="flex justify-between border-b pb-2">
                    <span className="text-gray-500">Website</span>
                    <span className="font-medium text-gray-900 truncate max-w-[50%]">{form.website || "-"}</span>
                  </div>
                  <div className="flex justify-between border-b pb-2">
                    <span className="text-gray-500">Location</span>
                    <span className="font-medium text-gray-900">{form.location || "-"}</span>
                  </div>
                </>
              )}
            </div>

            {/* TERMS */}
            <div className="flex gap-2 items-start mt-4">
              <input
                type="checkbox"
                name="agree"
                checked={form.agree}
                onChange={handleChange}
                className="mt-1"
              />
              <p className="text-xs text-[#64748b]">
                I agree to the <span className="text-[#1A75E8] cursor-pointer">Terms</span>, <span className="text-[#1A75E8] cursor-pointer">Privacy Policy</span> and confirm that I am over 18 years old.
              </p>
            </div>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <section className="min-h-screen flex flex-col md:flex-row bg-white relative">
      <Snowfall snowflakeCount={80} style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 50, pointerEvents: 'none' }} />

      {/* LEFT SECTION (50%) - Branding */}
      <div className="w-full md:w-[50%] bg-[#f5f7f8] flex flex-col justify-center items-center p-12 text-center border-b md:border-b-0 md:border-r border-[#eaecf0]">
        <div className="mb-8">
          <img
            src={picture}
            alt="FreCom Illustration"
            className="w-64 h-auto mx-auto mb-6 object-contain mix-blend-multiply"
          />
          <h1 className="text-4xl font-extrabold text-[#1A75E8] tracking-tight">FreCom</h1>
        </div>
        <h2 className="text-3xl font-bold text-[#0F1137] mb-4">
          Join Our Community
        </h2>
        <p className="text-[#AEB4C1] text-lg max-w-md mx-auto">
          Create an account to explore thousands of remote jobs or hire the best talent.
        </p>
      </div>

      {/* RIGHT SECTION (50%) - Form */}
      <div className="w-full md:w-[50%] bg-white flex flex-col justify-center items-center p-8">
        <div className="w-full max-w-sm">

          <div className="mb-8">
            <h3 className="text-2xl font-bold text-[#0F1137] mb-1">
              {currentStep === 4 ? "Review & Confirm" : "Create Account"}
            </h3>
            <p className="text-sm text-[#AEB4C1]">
              Step {currentStep} of 4
            </p>
            {/* Progress Bar */}
            <div className="w-full bg-gray-200 h-1.5 rounded-full mt-3 overflow-hidden">
              <div
                className="bg-[#1A75E8] h-full transition-all duration-300 ease-out"
                style={{ width: `${(currentStep / 4) * 100}%` }}
              />
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mb-6">

            {renderStepContent()}

            <div className="flex gap-4 mt-8">
              {currentStep > 1 && (
                <button
                  type="button"
                  onClick={handleBack}
                  className="px-6 py-3 border border-[#d0d5dd] text-[#344054] font-semibold rounded-lg hover:bg-gray-50 flex-1"
                >
                  Back
                </button>
              )}

              {currentStep < 4 ? (
                <button
                  type="button"

                  onClick={handleSubmit}
                  className="px-6 py-3 bg-[#1A75E8] text-white font-semibold rounded-lg hover:bg-[#1557b0] flex-1"
                >
                  Next
                </button>
              ) : (
                <button
                  type="submit"
                  className="px-6 py-3 bg-[#1A75E8] text-white font-semibold rounded-lg hover:bg-[#1557b0] flex-1"
                >
                  Confirm Registration
                </button>
              )}
            </div>

          </form>

          {/* LOGIN LINK */}
          <p className="text-sm text-center text-[#64748b]">
            Already have an account?{" "}
            <Link to="/login" className="text-[#1A75E8] font-semibold hover:text-[#1557b0]">
              Log In
            </Link>
          </p>

        </div>
      </div>
    </section>
  )
}
