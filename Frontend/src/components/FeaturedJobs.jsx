import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { IconBookmark, IconMapPin, IconClock, IconBriefcase } from "@tabler/icons-react";
import { useSavedJobs } from "@/context/SavedJobsContext";

const bgColors = ["bg-orange-50", "bg-blue-50", "bg-yellow-50", "bg-gray-50", "bg-green-50", "bg-purple-50"];

export default function FeaturedJobs() {
  const { toggleSaveJob, isJobSaved } = useSavedJobs();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await fetch("http://localhost:4000/api/jobs");
        if (response.ok) {
          const data = await response.json();
          // Show only top 4 jobs for the featured section
          setJobs(data.slice(0, 4));
        }
      } catch (error) {
        console.error("Failed to fetch featured jobs:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  return (
    <section className="bg-[#f8f9fa] py-24 relative overflow-hidden">
      {/* Background blobs or patterns can replace this simple bg */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-40">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-blue-100 rounded-full blur-3xl mix-blend-multiply filter" />
        <div className="absolute top-[20%] -right-[10%] w-[40%] h-[40%] bg-purple-100 rounded-full blur-3xl mix-blend-multiply filter" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-[#0F1137] mb-4">
            Featured Jobs
          </h2>
          <p className="text-[#AEB4C1] text-lg">
            Hand-picked jobs from top companies to help you start your career.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1A75E8]"></div>
          </div>
        ) : jobs.length === 0 ? (
          <div className="text-center py-12 text-[#64748b]">
            No jobs found.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {jobs.map((job, index) => {
              const bgColor = bgColors[index % bgColors.length];
              return (
                <div
                  key={job.id || index}
                  className="bg-white rounded-2xl p-6 flex flex-col justify-between shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center p-2 ${bgColor}`}>
                      {job.company?.logo ? (
                        <img
                          src={`http://localhost:4000${job.company.logo}`}
                          alt={job.companyName}
                          className="w-full h-full object-contain"
                          onError={(e) => {
                            e.target.onerror = null;
                            const parent = e.target.parentNode;
                            parent.innerHTML = `<span class="text-lg font-bold text-gray-700">${job.companyName?.[0] || 'C'}</span>`;
                          }}
                        />
                      ) : (
                        <span className="text-lg font-bold text-gray-700">{job.companyName?.charAt(0) || "C"}</span>
                      )}
                    </div>
                    <button
                      onClick={() => toggleSaveJob(job)}
                      className={`transition-colors p-2 rounded-full ${isJobSaved(job) ? "text-blue-600 bg-blue-50" : "text-gray-300 hover:text-blue-600 hover:bg-blue-50"}`}
                    >
                      <IconBookmark size={20} fill={isJobSaved(job) ? "currentColor" : "none"} />
                    </button>
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className="text-lg font-bold text-[#0F1137] leading-tight mb-2 group-hover:text-[#1A75E8] transition-colors line-clamp-2">
                      {job.title}
                    </h3>
                    <p className="text-sm text-gray-500 font-medium mb-4 line-clamp-1">
                      {job.companyName}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-md bg-blue-50 text-blue-600">
                        <IconBriefcase size={12} />
                        {job.type}
                      </span>
                      {job.experience && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-md bg-purple-50 text-purple-600">
                          <IconClock size={12} />
                          {job.experience}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                    <div>
                      <p className="text-lg font-bold text-[#0F1137]">
                        {job.salary ? (isNaN(job.salary) ? job.salary : `$${job.salary}`) : "Negotiable"}
                      </p>
                      <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5 line-clamp-1">
                        <IconMapPin size={12} />
                        {job.location || 'Remote'}
                      </p>
                    </div>

                    <Link to={`/job/${job.id}`}>
                      <button className="bg-[#1A75E8] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#1557b0] transition-colors opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 duration-300 whitespace-nowrap">
                        Apply
                      </button>
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        <div className="mt-12 text-center">
          <Link to="/remote-jobs" className="inline-block px-8 py-3 rounded-full border border-[#d0d5dd] font-semibold text-[#344054] hover:bg-gray-50 transition-colors">
            See All Jobs
          </Link>
        </div>
      </div>
    </section>
  );
}
