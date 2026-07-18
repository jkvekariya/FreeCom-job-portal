import { useState, useRef } from 'react';
import { X, Upload, CheckCircle, ChevronDown, Check } from 'lucide-react';

export default function JobApplicationModal({ isOpen, onClose, jobTitle, companyName, jobId, onSubmit }) {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        experience: '',
        education: '',
        languages: '',
        resume: null
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const fileInputRef = useRef(null);

    // Get user from local storage
    const loggedUser = localStorage.getItem("user");
    let userId = null;
    if (loggedUser) {
        try {
            userId = JSON.parse(loggedUser).id;
        } catch (e) { }
    }

    if (!isOpen) return null;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFormData(prev => ({ ...prev, resume: file }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!userId) {
            alert("Please log in to apply for this job.");
            return;
        }

        setIsSubmitting(true);

        const payload = new FormData();
        payload.append("jobId", jobId);
        payload.append("userId", userId);
        payload.append("fullName", formData.fullName);
        payload.append("email", formData.email);
        payload.append("phone", formData.phone);
        payload.append("experience", formData.experience);
        payload.append("education", formData.education);
        payload.append("languages", formData.languages);
        if (formData.resume) {
            payload.append("resume", formData.resume);
        }

        try {
            const res = await fetch("http://localhost:4000/api/applications/apply", {
                method: "POST",
                body: payload
            });

            if (res.ok) {
                const data = await res.json();
                console.log("Form Submitted:", data);
                if (onSubmit) onSubmit(formData);
                onClose();
            } else {
                const data = await res.json();
                alert(data.error || "Failed to submit application.");
            }
        } catch (error) {
            console.error(error);
            alert("A network error occurred. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
            <div
                className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl animate-in zoom-in-95 duration-200 border border-gray-100"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="sticky top-0 z-10 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-[#0F1137]">Apply for {jobTitle}</h2>
                        <p className="text-sm text-gray-500">at {companyName}</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-gray-100 rounded-full text-gray-400 hover:text-gray-600 transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Body */}
                <div className="p-6">
                    <form onSubmit={handleSubmit} className="space-y-6">

                        {/* Personal Info */}
                        <div className="grid grid-cols-1 gap-6">
                            <div>
                                <label className="block text-sm font-semibold text-[#0F1137] mb-2">Full Name</label>
                                <input
                                    type="text"
                                    name="fullName"
                                    required
                                    placeholder="e.g. John Doe"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#1A75E8] focus:ring-2 focus:ring-[#1A75E8]/20 outline-none transition-all placeholder:text-gray-400 text-[#0F1137]"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-semibold text-[#0F1137] mb-2">Email Address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        placeholder="john@example.com"
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#1A75E8] focus:ring-2 focus:ring-[#1A75E8]/20 outline-none transition-all placeholder:text-gray-400 text-[#0F1137]"
                                        value={formData.email}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-[#0F1137] mb-2">Phone Number</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        required
                                        placeholder="+1 (555) 000-0000"
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#1A75E8] focus:ring-2 focus:ring-[#1A75E8]/20 outline-none transition-all placeholder:text-gray-400 text-[#0F1137]"
                                        value={formData.phone}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Experience & Languages */}
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-semibold text-[#0F1137] mb-2">Total Experience (Years)</label>
                                <input
                                    type="number"
                                    min="0"
                                    step="0.5"
                                    name="experience"
                                    required
                                    placeholder="e.g. 3.5"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#1A75E8] focus:ring-2 focus:ring-[#1A75E8]/20 outline-none transition-all placeholder:text-gray-400 text-[#0F1137]"
                                    value={formData.experience}
                                    onChange={handleChange}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-[#0F1137] mb-2">Languages Known</label>
                                <input
                                    type="text"
                                    name="languages"
                                    placeholder="e.g. English, Spanish, French"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#1A75E8] focus:ring-2 focus:ring-[#1A75E8]/20 outline-none transition-all placeholder:text-gray-400 text-[#0F1137]"
                                    value={formData.languages}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>


                        {/* Education */}
                        <div>
                            <label className="block text-sm font-semibold text-[#0F1137] mb-2">Education Details</label>
                            <textarea
                                name="education"
                                rows="3"
                                placeholder="Include university, degree, and graduation year..."
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#1A75E8] focus:ring-2 focus:ring-[#1A75E8]/20 outline-none transition-all placeholder:text-gray-400 text-[#0F1137] resize-none"
                                value={formData.education}
                                onChange={handleChange}
                            />
                        </div>

                        {/* Resume Upload */}
                        <div>
                            <label className="block text-sm font-semibold text-[#0F1137] mb-2">Resume/CV</label>
                            <div
                                onClick={() => fileInputRef.current?.click()}
                                className={`border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer transition-all hover:bg-gray-50 ${formData.resume ? 'border-[#1A75E8] bg-blue-50/30' : 'border-gray-200'}`}
                            >
                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    onChange={handleFileChange}
                                    className="hidden"
                                    accept=".pdf,.doc,.docx"
                                />

                                {formData.resume ? (
                                    <div className="flex flex-col items-center text-center">
                                        <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-3">
                                            <CheckCircle size={24} />
                                        </div>
                                        <p className="font-semibold text-[#0F1137]">{formData.resume.name}</p>
                                        <p className="text-sm text-gray-500 mt-1">{(formData.resume.size / 1024 / 1024).toFixed(2)} MB</p>
                                        <button
                                            type="button"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setFormData(prev => ({ ...prev, resume: null }));
                                            }}
                                            className="text-red-500 text-sm font-semibold mt-3 hover:underline"
                                        >
                                            Remove file
                                        </button>
                                    </div>
                                ) : (
                                    <div className="flex flex-col items-center text-center">
                                        <div className="w-12 h-12 bg-blue-50 text-[#1A75E8] rounded-full flex items-center justify-center mb-3">
                                            <Upload size={24} />
                                        </div>
                                        <p className="font-semibold text-[#0F1137]">Click to upload or drag and drop</p>
                                        <p className="text-sm text-gray-500 mt-1">PDF, DOC, DOCX (Max 5MB)</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Submit Button */}
                        <div className="pt-4 border-t border-gray-100 flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={onClose}
                                className="px-6 py-3 rounded-xl font-semibold text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="px-8 py-3 rounded-xl font-semibold bg-[#1A75E8] text-white hover:bg-[#1557b0] transition-all shadow-lg shadow-blue-500/20 disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
                            >
                                {isSubmitting ? 'Submitting...' : 'Submit Application'}
                                {!isSubmitting && <Check size={18} />}
                            </button>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
}
