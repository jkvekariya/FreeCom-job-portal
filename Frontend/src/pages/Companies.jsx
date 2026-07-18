import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { Search, MapPin, Briefcase } from "lucide-react"

const getCompanyColor = (index) => {
  const colors = [
    "bg-red-100 text-red-600",
    "bg-blue-100 text-blue-600",
    "bg-yellow-100 text-yellow-600",
    "bg-cyan-100 text-cyan-600",
    "bg-green-100 text-green-600",
    "bg-purple-100 text-purple-600",
    "bg-rose-100 text-rose-500",
  ];
  return colors[index % colors.length];
};

export default function Companies() {
  const [visible, setVisible] = useState(6)
  const [searchTerm, setSearchTerm] = useState("")
  const [companies, setCompanies] = useState([]);

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        const response = await fetch("http://localhost:4000/api/auth/companies");
        if (response.ok) {
          const data = await response.json();
          setCompanies(data);
        }
      } catch (error) {
        console.error("Failed to fetch companies:", error);
      }
    };
    fetchCompanies();
  }, [])

  const filteredCompanies = companies.filter(c =>
    c.companyName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.industry?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <section className="bg-gradient-to-b from-[#F9FAFB] to-[#F2F4F7] min-h-screen">
      {/* HERO / HEADER SECTION */}
      <div className="bg-white border-b border-[#eaecf0]">
        <div className="max-w-7xl mx-auto px-6 py-16 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-[#0F1137] tracking-tight mb-4">
            Explore Top <span className="text-[#1A75E8]">Remote Companies</span>
          </h1>
          <p className="text-[#64748b] text-lg max-w-2xl mx-auto mb-10">
            Discover the best companies hiring for remote positions. Find your dream job at a culture that fits you.
          </p>

          {/* SEARCH BAR */}
          <div className="max-w-2xl mx-auto relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400 group-focus-within:text-[#1A75E8] transition-colors" />
            </div>
            <input
              className="w-full pl-12 pr-4 py-4 bg-white border border-[#d0d5dd] rounded-xl shadow-sm text-base text-[#0F1137] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1A75E8] focus:border-transparent transition-all"
              placeholder="Search by company name or industry..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="mt-6 flex justify-center gap-2 flex-wrap text-sm text-[#64748b]">
            <span className="font-medium mr-2">Popular:</span>
            {['Technology', 'Fintech', 'Healthcare', 'E-commerce'].map(tag => (
              <span key={tag} className="px-3 py-1 bg-[#F5F6F8] rounded-full border border-[#eaecf0] hover:bg-gray-100 cursor-pointer transition">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* SECTION HEADER */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-[#0F1137]">
            {searchTerm ? 'Search Results' : 'Featured Companies'}
          </h2>
          <span className="text-[#64748b] text-sm font-medium bg-white px-3 py-1 rounded-full border border-[#eaecf0]">
            {filteredCompanies.length} Companies found
          </span>
        </div>

        {/* COMPANIES GRID */}
        {filteredCompanies.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCompanies.slice(0, visible).map((company, index) => (
              <Link
                to={`/c/${company.id}`}
                key={index}
                className="bg-white rounded-2xl p-6 border border-[#eaecf0] hover:shadow-xl hover:border-[#1A75E8]/30 transition-all duration-300 group flex flex-col items-center text-center cursor-pointer relative overflow-hidden block"
              >
                {/* DECORATIVE TOP GRADIENT */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#1A75E8] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                {/* LOGO */}
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-bold mb-4 shadow-sm ${getCompanyColor(index)}`}>
                  {company.logo ? (
                    <img src={`http://localhost:4000${company.logo}`} alt={company.companyName} className="w-full h-full object-contain rounded-2xl" />
                  ) : (
                    company.companyName?.charAt(0).toUpperCase() || "C"
                  )}
                </div>

                {/* TEXT INFO */}
                <h3 className="text-lg font-bold text-[#0F1137] group-hover:text-[#1A75E8] transition-colors mb-1">
                  {company.companyName}
                </h3>
                <span className="text-sm text-[#64748b] mb-2 block truncate w-full px-4">
                  {company.website || "No website"}
                </span>

                {/* ABOUT INFO */}
                {company.about && (
                  <p className="text-sm text-gray-500 line-clamp-2 mb-4 px-4 text-center">
                    {company.about}
                  </p>
                )}

                {/* TAGS */}
                <div className="flex flex-wrap gap-2 justify-center w-full mb-6 px-2">
                  <div className="flex items-center text-xs font-medium text-[#475467] bg-[#F9FAFB] px-2.5 py-1 rounded-md border border-[#eaecf0]">
                    <Briefcase className="w-3 h-3 mr-1.5 text-[#98A2B3]" />
                    {company.industry || "Technology"}
                  </div>
                  {(() => {
                    if (!company.culture) return null;
                    try {
                      const cultures = JSON.parse(company.culture);
                      if (!Array.isArray(cultures)) return null;
                      // Display up to 2 culture tags
                      return cultures.slice(0, 2).map((c, i) => (
                        <div key={i} className="flex items-center text-xs font-medium text-green-700 bg-green-50 px-2.5 py-1 rounded-md border border-green-100">
                          {c}
                        </div>
                      ));
                    } catch (e) {
                      return null;
                    }
                  })()}
                </div>

                <div className="w-full mt-auto pt-4 border-t border-[#f2f4f7] flex items-center justify-between text-sm">
                  <div className="flex items-center text-[#64748b]">
                    <MapPin className="w-3.5 h-3.5 mr-1" />
                    {company.location || "Remote"}
                  </div>
                  <span className="text-[#1A75E8] font-semibold bg-[#eff8ff] px-3 py-1 rounded-full">
                    {company._count?.jobs || 0} Jobs
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-[#eaecf0]">
            <div className="mb-4">
              <Search className="w-12 h-12 text-gray-300 mx-auto" />
            </div>
            <h3 className="text-lg font-semibold text-[#0F1137]">No companies found</h3>
            <p className="text-[#64748b]">Try adjusting your search terms.</p>
          </div>
        )}

        {/* Load More */}
        {visible < filteredCompanies.length && (
          <div className="text-center mt-12">
            <button
              onClick={() => setVisible(v => v + 3)}
              className="px-8 py-3 bg-white text-[#344054] font-semibold rounded-lg border border-[#eaecf0] hover:bg-gray-50 hover:text-[#1A75E8] transition-colors shadow-sm"
            >
              Load More Companies
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
