import { useState, useEffect } from "react";
import { IconBriefcase, IconMapPin, IconCurrencyDollar, IconBuildingSkyscraper, IconPlus, IconList, IconUsers, IconSettings, IconMessage, IconSparkles } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Select, SelectItem, SelectTrigger, SelectContent, SelectValue } from "@/components/ui/select";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/context/ToastContext";

export default function PostJob() {
  const navigate = useNavigate();
  const toast = useToast();

  const loggedUser = localStorage.getItem("user");
  const userSession = loggedUser ? JSON.parse(loggedUser) : null;

  const [isGenerating, setIsGenerating] = useState(false);
  const [gigMode, setGigMode] = useState(false);
  const [form, setForm] = useState({
    title: "",
    company: "",
    location: "",
    type: "full-time",
    salary: "",
    experience: "junior",
    skills: "",
    description: "",
    isRemote: true,
  });

  const toggleGigMode = (isGig) => {
    setGigMode(isGig);
    setForm(prev => ({
      ...prev,
      type: isGig ? 'contract' : 'full-time',
      salary: isGig ? '50' : prev.salary, // Default bounty
    }));
  };

  // Auto-fill company details on mount
  useEffect(() => {
    let companyName = "";
    let companyLocation = "";

    // Try finding the rich profile first
    const companyProfile = localStorage.getItem("company_profile");
    if (companyProfile) {
      const p = JSON.parse(companyProfile);
      companyName = p.name || p.companyName || "";
      companyLocation = p.location || "";
    }

    // Fallback to basic session
    if (!companyName && userSession) {
      companyName = userSession.name || userSession.companyName || "";
      companyLocation = userSession.location || "";
    }

    setForm(prev => ({
      ...prev,
      company: companyName,
      location: prev.location || companyLocation
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : name === "isRemote" ? value === "true" : value,
    });
  };

  const handleSelectChange = (name, value) => {
    setForm({
      ...form,
      [name]: value,
    });
  };

  const handleAIGenerate = () => {
    if (!form.title) {
      toast.error("Please enter a Job Title first.");
      return;
    }

    setIsGenerating(true);

    // Simulate AI API call
    setTimeout(() => {
      const aiDescription = `
We are looking for a talented **${form.title}** for postion of "${form.experience} Developer" to join our team at **${form.company || "our company"}**. In this role, you will be responsible for building high-quality solutions${form.skills ? ` using technologies like **${form.skills}**` : ""}.

### 🚀 Key Responsibilities:
- Design and implement scalable software solutions.
- Collaborate with cross-functional teams to define, design, and ship new features.
- Write clean, maintainable, and efficient code.
- Troubleshoot, debug, and upgrade existing systems.
- Participate in code reviews and advocate for best practices.

### 🛠️ Required Skills & Qualifications:
${form.skills ? `- Proficiency in **${form.skills}**.` : "- Strong technical background in relevant technologies."}
- Experience with modern development workflows (Git, CI/CD).
- Strong problem-solving skills and attention to detail.
- Excellent communication and teamwork abilities.
- Bachelor's degree in Computer Science or related field (preferred).

### 🌟 Why Join Us?
- Competitive salary${form.salary ? ` (${form.salary})` : ""} and benefits package.
- Flexible work environment${form.location && form.location.toLowerCase().includes("remote") ? " (Remote friendly)" : ""}.
- Opportunity to work on challenging and impactful projects.
- Continuous learning and career growth opportunities.

If you are passionate about technology and want to make an impact, we'd love to hear from you!
        `.trim();

      setForm(prev => ({ ...prev, description: aiDescription }));
      setIsGenerating(false);
      toast.success("Job description generated!");
    }, 1500);
  };

  const [isSubmitting, setIsSubmitting] = useState(false);

  // ...

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const userStr = localStorage.getItem("user");
      if (!userStr) {
        toast.error("Please login as a company to post jobs.");
        setIsSubmitting(false);
        return;
      }
      const user = JSON.parse(userStr);

      if (user.role !== "company") {
        toast.error("Only company accounts can post jobs.");
        setIsSubmitting(false);
        return;
      }

      const payload = {
        ...form,
        companyId: user.id,
      };

      const response = await fetch("http://localhost:4000/api/jobs/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success("Job posted successfully!");
        setForm({
          title: "",
          company: "",
          location: "",
          type: "full-time",
          salary: "",
          experience: "junior",
          skills: "",
          description: "",
          isRemote: true,
        });
      } else {
        toast.error(data.error || "Failed to post job");
      }
    } catch (error) {
      console.error("Error posting job:", error);
      toast.error("An error occurred while posting the job.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const sidebarItems = [
    { icon: <IconPlus size={20} />, label: "Post a Job", path: "/post-job", active: true },
    { icon: <IconList size={20} />, label: "Manage Jobs", path: "/manage-jobs", active: false },
    { icon: <IconUsers size={20} />, label: "Applicants", path: "/applicants", active: false },
    { icon: <IconMessage size={20} />, label: "Messages", path: "/messages", active: false },
    { icon: <IconSettings size={20} />, label: "Settings", path: "/settings", active: false },
  ]

  return (
    <div className="min-h-screen bg-[#F0F2F5] flex font-sans">

      {/* 🔹 SIDEBAR */}
      <aside className="w-80 bg-white border-r border-[#E5E7EB] px-6 py-8 hidden md:block sticky top-0 h-screen overflow-y-auto">
        <div className="flex items-center justify-center lg:justify-start lg:px-8 mb-12">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-200">
            {userSession?.name?.charAt(0) || "C"}
          </div>
          <h1 className="hidden lg:block ml-4 text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 tracking-tight">{userSession?.name || "Company Dashboard"}</h1>
        </div>

        <nav className="space-y-2">
          {sidebarItems.map((item, index) => (
            <button
              key={index}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl text-[15px] font-medium transition-all duration-200 group
                ${item.active
                  ? "bg-[#EFF6FF] text-[#2563EB]"
                  : "text-[#4B5563] hover:bg-[#F3F4F6] hover:text-[#1F2937]"
                }`}
            >
              <span className={item.active ? "text-[#2563EB]" : "text-[#9CA3AF] group-hover:text-[#1F2937]"}>
                {item.icon}
              </span>
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* 🔹 MAIN CONTENT */}
      <main className="flex-1 max-w-5xl mx-auto px-8 py-10">

        <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[#111827] tracking-tight">
              {gigMode ? "Post a Micro-Gig" : "Post a New Job"}
            </h1>
            <p className="text-[#6B7280] mt-2">
              {gigMode ? "Get small tasks done quickly by community experts." : "Create a new job listing to attract top talent."}
            </p>
          </div>

          <div className="bg-white p-1 rounded-lg border shadow-sm flex">
            <button
              onClick={() => toggleGigMode(false)}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${!gigMode ? 'bg-[#2563EB] text-white shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
            >
              Standard Job
            </button>
            <button
              onClick={() => toggleGigMode(true)}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${gigMode ? 'bg-indigo-600 text-white shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
            >
              Micro-Gig / Bounty
            </button>
          </div>
        </header>

        <form onSubmit={handleSubmit} className="space-y-8">

          {/* JOB DETAILS CARD */}
          <div className="bg-white rounded-2xl shadow-sm border border-[#E5E7EB] p-8">
            <div className="flex items-center gap-2 mb-6 border-b border-[#F3F4F6] pb-4">
              <h3 className="text-lg font-bold text-[#111827]">
                {gigMode ? "Task Details" : "Job Details"}
              </h3>
            </div>

            <div className="grid gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-[#374151]">
                  {gigMode ? "Task/Issue Title" : "Job Title"}
                </label>
                <Input
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="e.g. Senior Frontend Engineer"
                  required
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Field>
                    <FieldLabel htmlFor="type" className="text-sm font-semibold text-[#374151]">Employment Type</FieldLabel>
                    <Select
                      name="type"
                      value={form.type}
                      onValueChange={(value) => handleSelectChange("type", value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select Type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="full-time">Full Time</SelectItem>
                        <SelectItem value="part-time">Part Time</SelectItem>
                        <SelectItem value="freelance">Freelance</SelectItem>
                        <SelectItem value="contract">Contract</SelectItem>
                      </SelectContent>
                    </Select>
                  </Field>
                </div>

                <div className="space-y-2">
                  <Field>
                    <FieldLabel htmlFor="experience" className="text-sm font-semibold text-[#374151]">Experience Level</FieldLabel>
                    <Select
                      name="experience"
                      value={form.experience}
                      onValueChange={(value) => handleSelectChange("experience", value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select Level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="junior">Junior</SelectItem>
                        <SelectItem value="mid-level">Mid-Level</SelectItem>
                        <SelectItem value="senior">Senior</SelectItem>
                        <SelectItem value="lead">Lead</SelectItem>
                      </SelectContent>
                    </Select>
                  </Field>
                </div>

                <div className="space-y-2 md:col-span-2 lg:col-span-1">
                  <Field>
                    <FieldLabel htmlFor="isRemote" className="text-sm font-semibold text-[#374151]">Workplace Type</FieldLabel>
                    <Select
                      name="isRemote"
                      value={form.isRemote ? "true" : "false"}
                      onValueChange={(value) => handleSelectChange("isRemote", value === "true")}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select Workplace Type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="true">Remote</SelectItem>
                        <SelectItem value="false">On-site</SelectItem>
                      </SelectContent>
                    </Select>
                  </Field>
                </div>
              </div>

              <div className="space-y-2">
                < FieldLabel htmlFor="salary" className="text-sm font-semibold text-[#374151]">
                  {gigMode ? "Bounty Amount ($)" : "Salary Range"}
                </FieldLabel>
                <div className="relative">
                  <IconCurrencyDollar className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]" size={18} />
                  <Input
                    name="salary"
                    value={form.salary}
                    onChange={handleChange}
                    placeholder={gigMode ? "e.g. 50" : "e.g. $80k - $120k"}
                    className="pl-10 h-11 bg-white border-[#D1D5DB] focus:border-[#2563EB] focus:ring-4 focus:ring-blue-50/50 rounded-lg transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <FieldLabel htmlFor="skills" className="text-sm font-semibold text-[#374151]">Technical Skills</FieldLabel>
                <Input
                  name="skills"
                  value={form.skills}
                  onChange={handleChange}
                  placeholder="e.g. React, Node.js, Python"
                  className="h-11 bg-white border-[#D1D5DB] focus:border-[#2563EB] focus:ring-4 focus:ring-blue-50/50 rounded-lg transition-all"
                />
              </div>
            </div>
          </div>

          {/* COMPANY & LOCATION CARD */}
          <div className="bg-white rounded-2xl shadow-sm border border-[#E5E7EB] p-8">
            <div className="flex items-center gap-2 mb-6 border-b border-[#F3F4F6] pb-4">
              <h3 className="text-lg font-bold text-[#111827]">Company & Location</h3>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <FieldLabel htmlFor="company" className="text-sm font-semibold text-[#374151]">Company Name</FieldLabel>
                <div className="relative">
                  <IconBuildingSkyscraper className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]" size={18} />
                  <Input
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="e.g. TechCorp Inc."
                    className="pl-10 h-11 bg-white border-[#D1D5DB] focus:border-[#2563EB] focus:ring-4 focus:ring-blue-50/50 rounded-lg transition-all"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                < FieldLabel htmlFor="location" className="text-sm font-semibold text-[#374151]">Location</FieldLabel>
                <div className="relative">
                  <IconMapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]" size={18} />
                  <Input
                    name="location"
                    value={form.location}
                    onChange={handleChange}
                    placeholder="e.g. Remote, San Francisco"
                    className="pl-10 h-11 bg-white border-[#D1D5DB] focus:border-[#2563EB] focus:ring-4 focus:ring-blue-50/50 rounded-lg transition-all"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* DESCRIPTION CARD */}
          <div className="bg-white rounded-2xl shadow-sm border border-[#E5E7EB] p-8">
            <div className="flex items-center justify-between mb-6 border-b border-[#F3F4F6] pb-4">
              <h3 className="text-lg font-bold text-[#111827]">Job Description</h3>
              <button
                type="button"
                onClick={handleAIGenerate}
                disabled={isGenerating || !form.title}
                className="flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-lg text-sm font-medium hover:opacity-90 transition disabled:opacity-50"
              >
                <IconSparkles size={16} />
                {isGenerating ? "Generating..." : "Auto-Generate with AI"}
              </button>
            </div>

            <Textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={12}
              placeholder="Describe the responsibilities, requirements, and benefits..."
              className="w-full px-4 py-3 bg-white border border-[#D1D5DB] rounded-lg outline-none focus:border-[#2563EB] focus:ring-4 focus:ring-blue-50/50 transition-all resize-y min-h-[200px] text-sm text-[#111827]"
            />
          </div>

          <div className="flex justify-end pt-4 pb-12">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="h-12 px-8 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold rounded-lg shadow-sm hover:shadow-md transition-all text-base disabled:opacity-50"
            >
              {isSubmitting ? "Publishing..." : "Publish Job Post"}
            </Button>
          </div>
        </form>
      </main>
    </div>
  );
}
