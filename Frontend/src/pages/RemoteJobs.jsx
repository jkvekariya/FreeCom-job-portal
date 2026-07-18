import { useState, useEffect } from "react"
import { Link, useSearchParams } from "react-router-dom"
import { Search, MapPin, Clock, DollarSign, Briefcase, Bookmark } from "lucide-react"
import { useSavedJobs } from "@/context/SavedJobsContext"

const categories = [
  "Design",
  "Development",
  "Security",
  "Research",
  "Gaming",
  "Marketing",
]

export default function RemoteJobs() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get("category");
  const searchQueryParam = searchParams.get("search");
  const { toggleSaveJob, isJobSaved } = useSavedJobs();

  const [visibleJobs, setVisibleJobs] = useState(6)
  const [activeCategory, setActiveCategory] = useState("All")
  const [searchQuery, setSearchQuery] = useState(searchQueryParam || "")
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await fetch("http://localhost:4000/api/jobs");
        if (response.ok) {
          const data = await response.json();
          setJobs(data);
        }
      } catch (error) {
        console.error("Failed to fetch jobs:", error);
      }
    };
    fetchJobs();
  }, []);

  useEffect(() => {
    if (categoryParam) {
      const decodedCategory = decodeURIComponent(categoryParam);
      const isValidCategory = categories.includes(decodedCategory);
      if (isValidCategory) {
        setActiveCategory(decodedCategory);
      }
    }
    if (searchQueryParam) {
      setSearchQuery(decodeURIComponent(searchQueryParam));
    }
  }, [categoryParam, searchQueryParam]);

  const handleLoadMore = () => {
    setVisibleJobs((prev) => prev + 3)
  }

  const handleSearch = () => {
    const params = new URLSearchParams(searchParams);
    if (searchQuery.trim()) {
      params.set("search", searchQuery.trim());
    } else {
      params.delete("search");
    }
    setSearchParams(params);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const filteredJobs = jobs.filter(job => {
    const matchesCategory = activeCategory === "All" || (
      job.title.toLowerCase().includes(activeCategory.toLowerCase()) ||
      job.skills?.toLowerCase().includes(activeCategory.toLowerCase()) ||
      job.description?.toLowerCase().includes(activeCategory.toLowerCase())
    );

    const matchesSearch = !searchQuery.trim() || (
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.companyName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.skills?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.description?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return matchesCategory && matchesSearch;
  });

  return (
    <section className="bg-gray-50 min-h-screen">

      {/* PAGE HEADER */}
      <div className="bg-white border-b border-[#eaecf0]">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <h1 className="text-3xl font-bold text-[#0F1137] mb-2">
            Discover The <span className="text-[#1A75E8]">Best Remote Jobs</span>
          </h1>
          <p className="text-[#64748b]">
            Browse thousands of remote jobs from top companies and startups.
          </p>

          {/* SEARCH AREA */}
          <div className="mt-8 flex bg-white rounded-xl border border-[#d0d5dd] shadow-sm max-w-2xl overflow-hidden focus-within:ring-2 focus-within:ring-[#1A75E8] focus-within:border-transparent transition-all">
            <div className="flex-1 flex items-center px-4 py-3">
              <Search className="h-5 w-5 text-gray-400 mr-3" />
              <input
                className="w-full outline-none text-[#0F1137] placeholder-gray-400"
                placeholder="Search by job title, company, or keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleKeyDown}
              />
            </div>
            <button
              onClick={handleSearch}
              className="bg-[#1A75E8] text-white px-8 font-semibold hover:bg-[#1557b0] transition-colors"
            >
              Search
            </button>
          </div>

          {/* CATEGORIES */}
          <div className="mt-8">
            <h2 className="text-xs font-semibold text-[#64748b] uppercase tracking-wider mb-3">
              Popular Categories
            </h2>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => {
                  setActiveCategory("All")
                  setVisibleJobs(6)
                }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border
                      ${activeCategory === "All"
                    ? "bg-[#eff8ff] text-[#1A75E8] border-[#1A75E8]"
                    : "bg-white text-[#344054] border-[#eaecf0] hover:bg-gray-50 hover:border-gray-300"
                  }`}
              >
                All
              </button>
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => {
                    setActiveCategory(c)
                    setVisibleJobs(6)
                  }}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border
                        ${activeCategory === c
                      ? "bg-[#eff8ff] text-[#1A75E8] border-[#1A75E8]"
                      : "bg-white text-[#344054] border-[#eaecf0] hover:bg-gray-50 hover:border-gray-300"
                    }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* JOBS GRID */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-[#0F1137]">
            {activeCategory === "All" ? "All Job Postings" : `${activeCategory} Jobs`}
          </h2>
          <span className="text-sm text-[#64748b] font-medium bg-white px-3 py-1 rounded-full border border-[#eaecf0] shadow-sm">
            Showing {Math.min(visibleJobs, filteredJobs.length)} of {filteredJobs.length} jobs
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredJobs.slice(0, visibleJobs).map((job, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 flex flex-col justify-between border border-[#eaecf0] hover:shadow-xl hover:border-[#1A75E8]/30 transition-all duration-300 group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl border border-[#f2f4f7] bg-white flex items-center justify-center p-2 shadow-sm group-hover:shadow-md transition-shadow">
                    {job.company?.logo ? (
                      <img src={`http://localhost:4000${job.company.logo}`} alt={job.companyName} className="w-full h-full object-contain" />
                    ) : (
                      <span className="text-lg font-bold text-[#1A75E8]">{job.companyName?.charAt(0) || "C"}</span>
                    )}
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0F1137] group-hover:text-[#1A75E8] transition-colors">
                      {job.title}
                    </h3>
                    <p className="text-sm text-[#64748b] font-medium">
                      {job.companyName}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => toggleSaveJob(job)}
                  className={`transition-colors p-2 rounded-full ${isJobSaved(job) ? "text-[#1A75E8] bg-blue-50" : "text-gray-400 hover:text-[#1A75E8] hover:bg-blue-50"}`}
                >
                  <Bookmark className="h-5 w-5" fill={isJobSaved(job) ? "currentColor" : "none"} />
                </button>
              </div>

              {/* TAGS */}
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 text-xs font-medium border border-blue-100 uppercase">
                  <Clock className="w-3 h-3 mr-1" /> {job.type}
                </span>
                {job.experience && (
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-purple-50 text-purple-700 text-xs font-medium border border-purple-100 capitalize">
                    <Briefcase className="w-3 h-3 mr-1" /> {job.experience}
                  </span>
                )}
                {job.skills && job.skills.split(',').map(tag => (
                  <span key={tag.trim()} className="inline-flex px-2.5 py-1 rounded-md bg-gray-100 text-gray-600 text-xs font-medium border border-gray-200">
                    {tag.trim()}
                  </span>
                ))}
              </div>

              {/* FOOTER */}
              <div className="mt-auto pt-4 border-t border-[#f2f4f7] flex items-center justify-between">
                <div>
                  <div className="flex items-center text-[#0F1137] font-bold text-lg">
                    {job.salary ? (isNaN(job.salary) ? job.salary : `$${job.salary}`) : "Negotiable"}
                  </div>
                  <div className="flex items-center text-xs text-[#64748b] mt-0.5">
                    <MapPin className="w-3 h-3 mr-1" /> {job.location || 'Remote'}
                  </div>
                </div>

                <Link to={`/job/${job.id}`}>
                  <button className="bg-white border border-[#1A75E8] text-[#1A75E8] px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#1A75E8] hover:text-white transition-all shadow-sm">
                    Apply Now
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        {visibleJobs < filteredJobs.length && (
          <div className="text-center mt-12">
            <button
              onClick={handleLoadMore}
              className="px-8 py-3 bg-white text-[#344054] font-semibold rounded-lg border border-[#eaecf0] hover:bg-gray-50 hover:text-[#1A75E8] transition-colors shadow-sm"
            >
              Load More Jobs
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
