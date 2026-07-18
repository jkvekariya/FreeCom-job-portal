import { redirect, useParams, Link, useNavigate } from "react-router-dom";
import {
  IconMapPin,
  IconBriefcase,
  IconClock,
  IconCurrencyDollar,
  IconCalendar,
  IconBuildingSkyscraper,
  IconArrowLeft,
  IconShare,
  IconBookmark,
  IconFlag,
  IconSparkles,
  IconCheck,
  IconX
} from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { useToast } from "@/context/ToastContext";
import { useSavedJobs } from "@/context/SavedJobsContext";
import JobApplicationModal from "../components/JobApplicationModal";
import ResumeAnalysisModal from "../components/ResumeAnalysisModal";

export default function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const { toggleSaveJob, isJobSaved } = useSavedJobs();
  const [isApplicationModalOpen, setIsApplicationModalOpen] = useState(false);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  const [job, setJob] = useState(null);
  const [similarJobs, setSimilarJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobDetails = async () => {
      try {
        setLoading(true);
        const response = await fetch(`http://localhost:4000/api/jobs/${id}`);
        if (response.ok) {
          const data = await response.json();
          setJob(data);

          // Fetch similar jobs
          const allJobsResp = await fetch("http://localhost:4000/api/jobs");
          if (allJobsResp.ok) {
            const allJobs = await allJobsResp.json();

            // Similarity logic
            const currentJobSkills = data.skills?.toLowerCase().split(',').map(s => s.trim()) || [];

            const filtered = allJobs
              .filter(j => j.id !== id) // Exclude current job
              .map(j => {
                let score = 0;
                if (j.type === data.type) score += 2;

                const jSkills = j.skills?.toLowerCase().split(',').map(s => s.trim()) || [];
                const commonSkills = jSkills.filter(s => currentJobSkills.includes(s));
                score += commonSkills.length;

                return { ...j, score };
              })
              .sort((a, b) => b.score - a.score)
              .slice(0, 3);

            setSimilarJobs(filtered);
          }
        } else {
          setJob(null);
        }
      } catch (error) {
        console.error("Failed to fetch job details:", error);
        setJob(null);
      } finally {
        setLoading(false);
      }
    };
    fetchJobDetails();
  }, [id]);

  const handleReport = () => {
    toast.success("Job reported successfully. We will review it shortly.");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8F9FA] flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1A75E8]"></div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-[#F8F9FA] flex flex-col justify-center items-center">
        <h2 className="text-2xl font-bold text-[#0F1137] mb-4">Job Not Found</h2>
        <Button onClick={() => navigate("/remote-jobs")} className="bg-[#1A75E8] hover:bg-[#1557b0]">
          Back to Jobs
        </Button>
      </div>
    );
  }

  // Parse generic string requirements (comma separated or newline separated)
  const requirementsList = job.skills
    ? job.skills.split(',').map(s => s.trim()).filter(s => s)
    : ["No specific requirements listed"];

  return (
    <div className="min-h-screen bg-[#F8F9FA] pb-20 font-sans">
      {/* Top Navigation / Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <button
            onClick={() => navigate("/remote-jobs")}
            className="flex items-center gap-2 text-sm text-gray-500 hover:text-[#1A75E8] transition-colors"
          >
            <IconArrowLeft size={18} />
            Back to Jobs
          </button>
          <div className="flex gap-4">
            <button
              onClick={handleReport}
              className="text-gray-400 hover:text-red-600 transition-colors flex items-center gap-1"
              title="Report Job"
            >
              <IconFlag size={20} />
            </button>
            <button className="text-gray-400 hover:text-[#1A75E8] transition-colors"><IconShare size={20} /></button>
            <button
              onClick={() => job && toggleSaveJob(job)}
              className={`transition-colors ${job && isJobSaved(job) ? "text-[#1A75E8]" : "text-gray-400 hover:text-[#1A75E8]"}`}
              title={job && isJobSaved(job) ? "Unsave Job" : "Save Job"}
            >
              <IconBookmark size={20} fill={job && isJobSaved(job) ? "currentColor" : "none"} />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid lg:grid-cols-3 gap-8">

          {/* Left Column: Main Content */}
          <div className="lg:col-span-2 space-y-8">

            {/* Job Header Card */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <div className="flex items-start gap-6">
                <div className="w-20 h-20 rounded-2xl bg-[#0F1137] flex items-center justify-center text-white text-3xl font-bold overflow-hidden">
                  {job.company?.logo ? (
                    <img
                      src={`http://localhost:4000${job.company.logo}`}
                      alt={job.companyName}
                      className="w-full h-full object-contain bg-white"
                      onError={(e) => {
                        e.target.onerror = null;
                        const parent = e.target.parentNode;
                        parent.innerHTML = job.companyName?.[0] || "C";
                      }}
                    />
                  ) : (
                    job.companyName?.[0] || 'C'
                  )}
                </div>
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-[#0F1137] mb-2">{job.title}</h1>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 font-medium">
                    <span className="flex items-center gap-1.5">
                      <IconBuildingSkyscraper size={18} className="text-gray-400" />
                      {job.companyName}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <IconMapPin size={18} className="text-gray-400" />
                      {job.location || 'Not Specified'} • {job.isRemote ? "Remote" : "On-site"}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <IconBriefcase size={18} className="text-gray-400" />
                      {job.type || 'Full-time'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Job Description */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 space-y-8 text-gray-600 leading-relaxed">
              <section>
                <h3 className="text-xl font-bold text-[#0F1137] mb-4">Job Description</h3>
                <p className="whitespace-pre-line">{job.description || "No description provided."}</p>
              </section>

              <section>
                <h3 className="text-xl font-bold text-[#0F1137] mb-4">Requirements & Skills</h3>
                <ul className="space-y-3">
                  {requirementsList.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#1A75E8] flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>

          {/* Right Column: Sidebar */}
          <div className="space-y-6">

            {/* Apply Card */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100  top-6">
              <h3 className="font-bold text-[#0F1137] mb-6">Job Overview</h3>

              <div className="space-y-5 mb-8">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-[#1A75E8]">
                    <IconCurrencyDollar size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide">Salary</p>
                    <p className="font-semibold text-[#0F1137]">{job.salary || 'Negotiable'}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center text-purple-600">
                    <IconMapPin size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide">Workplace Type / Location</p>
                    <p className="font-semibold text-[#0F1137]">
                      {job.isRemote ? "Remote" : "On-site"} {job.location ? `• ${job.location}` : ""}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center text-green-600">
                    <IconCalendar size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide">Job Posted</p>
                    <p className="font-semibold text-[#0F1137]">{new Date(job.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center text-orange-600">
                    <IconClock size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide">Job Expiry</p>
                    <p className="font-semibold text-[#0F1137]">In 30 Days</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                {/* <Button
                  onClick={() => setIsResumeModalOpen(true)}
                  className="w-full h-12 text-base font-semibold bg-white text-[#1A75E8] border border-[#1A75E8] hover:bg-blue-50"
                >
                  <IconSparkles size={20} className="mr-2" /> Check My Fit
                </Button> */}

                <Button
                  onClick={() => setIsApplicationModalOpen(true)}
                  className="w-full h-12 text-base font-semibold bg-[#1A75E8] hover:bg-[#1557b0] shadow-lg shadow-blue-500/20"
                >
                  Apply Now
                </Button>
              </div>
            </div>

            {/* Company Info */}
            <div className="bg-[#0F1137] rounded-2xl p-6 text-white text-center">
              <div className="w-16 h-16 bg-white rounded-xl mx-auto mb-4 flex items-center justify-center text-[#0F1137] font-bold text-2xl overflow-hidden">
                {job.company?.logo ? (
                  <img
                    src={`http://localhost:4000${job.company.logo}`}
                    alt={job.companyName}
                    className="w-full h-full object-contain bg-white"
                  />
                ) : (
                  job.companyName?.[0] || 'C'
                )}
              </div>
              <h3 className="font-bold text-lg mb-1">{job.companyName}</h3>
              {job.company?.website && (
                <a href={job.company.website} target="_blank" rel="noopener noreferrer" className="text-blue-400 text-sm hover:underline">
                  View Website
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Similar Jobs Section */}
        {similarJobs.length > 0 && (
          <div className="mt-20">
            <h2 className="text-2xl font-bold text-[#0F1137] mb-8">Similar Jobs</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {similarJobs.map((sJob) => (
                <div key={sJob.id} className="bg-white p-6 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow cursor-pointer relative group">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center overflow-hidden">
                      {sJob.company?.logo ? (
                        <img src={`http://localhost:4000${sJob.company.logo}`} alt={sJob.companyName} className="w-full h-full object-contain" />
                      ) : (
                        <span className="text-sm font-bold text-gray-500">{sJob.companyName?.[0]}</span>
                      )}
                    </div>
                    <span className="text-xs font-semibold px-2 py-1 bg-blue-50 text-blue-600 rounded uppercase">{sJob.type}</span>
                  </div>
                  <h3 className="font-bold text-[#0F1137] mb-1 group-hover:text-[#1A75E8] transition-colors">
                    <Link to={`/job/${sJob.id}`}>{sJob.title}</Link>
                  </h3>
                  <p className="text-sm text-gray-400 mb-4 flex items-center gap-1">
                    {sJob.companyName}
                    • {sJob.location || (sJob.isRemote ? 'Remote' : 'On-site')}
                  </p>
                  <p className="text-sm font-semibold text-[#0F1137]">
                    {sJob.salary || 'Negotiable'}
                  </p>

                  {/* Full card link overlay */}
                  <Link to={`/job/${sJob.id}`} className="absolute inset-0" />
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      <JobApplicationModal
        isOpen={isApplicationModalOpen}
        onClose={() => setIsApplicationModalOpen(false)}
        jobTitle={job.title}
        companyName={job.companyName}
        jobId={job.id}
        onSubmit={(data) => {
          console.log("Application Submitted", data);
        }}
      />

      <ResumeAnalysisModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
        jobRequirements={requirementsList}
      />
    </div >
  );
}
