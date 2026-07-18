import { Search, MapPin } from "lucide-react"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

export default function Hero() {
  const [query, setQuery] = useState("")
  const navigate = useNavigate()

  const handleSearch = () => {
    if (query.trim()) {
      navigate(`/remote-jobs?search=${encodeURIComponent(query.trim())}`)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch()
    }
  }

  return (
    <section className="bg-gradient-to-b from-[#F5F7F9] to-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#E0E7FF]/30 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-16 items-top relative z-10">

        <div className="animate-fade-in-up px-6 py-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-[#1A75E8] text-xs font-semibold mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-f lex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#1A75E8]"></span>
            </span>
            #1 Platform for Remote Jobs
          </div>

          <h1 className="text-5xl lg:text-6xl font-extrabold text-[#0F1137] leading-[1.15] mb-6 tracking-tight">
            Find <span className="text-[#1A75E8]">Remote Work</span><br />
            From <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#1A75E8] to-[#00C6FB]">Anywhere</span>
          </h1>

          <p className="text-lg text-[#64748b] max-w-lg mb-10 leading-relaxed">
            Connect with 10,000+ top companies hiring for remote positions. Work from home, a cafe, or a beach.
          </p>

          {/* SEARCH BAR */}
          <div className="relative group max-w-lg">
            <div className="flex bg-white rounded-2xl border border-[#eaecf0] shadow-lg shadow-gray-100/50 p-2 transition-all duration-300 focus-within:ring-4 focus-within:ring-[#1A75E8]/10 focus-within:border-[#1A75E8]">
              <div className="flex-1 flex items-center pl-4">
                <Search className="text-gray-400 h-5 w-5 mr-3 group-focus-within:text-[#1A75E8] transition-colors" />
                <input
                  className="w-full py-3 outline-none text-[#0F1137] placeholder-gray-400 font-medium bg-transparent"
                  placeholder="Search query..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleKeyDown}
                />
              </div>
              <button
                onClick={handleSearch}
                className="bg-[#1A75E8] px-8 py-3 rounded-xl text-white font-semibold hover:bg-[#1557b0] transition-colors shadow-md shadow-blue-500/20"
              >
                Search
              </button>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3 text-sm text-[#64748b] items-center">
            <span className="font-medium text-[#0F1137]">Trending:</span>
            {['Frontend', 'Design', 'Marketing', 'DevOps'].map(tag => (
              <span key={tag} className="px-3 py-1 bg-white border border-[#eaecf0] rounded-full hover:border-[#1A75E8] hover:text-[#1A75E8] cursor-pointer transition-colors">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="hidden md:block relative">
          <div className="absolute -inset-4 bg-gradient-to-r from-blue-100 to-indigo-50 rounded-full blur-3xl opacity-50 -z-10"></div>
          <img
            src="https://illustrations.popsy.co/blue/work-from-home.svg"
            alt="Remote work illustration"
            className="w-full h-auto drop-shadow-xl transform hover:scale-105 transition-transform duration-500"
          />
        </div>

      </div>
    </section>
  )
}
