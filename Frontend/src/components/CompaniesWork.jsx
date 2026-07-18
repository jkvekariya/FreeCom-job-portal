const companies = [
  { name: "InVision", color: "text-pink-500" },
  { name: "GitLab", color: "text-orange-600" },
  { name: "Airbnb", color: "text-red-500" },
  { name: "Google", color: "text-blue-600" },
  { name: "GitHub", color: "text-gray-900" },
  { name: "Microsoft", color: "text-blue-500" },
];

export default function Companies() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">

        <h2 className="text-xl font-medium text-gray-500 mb-12 uppercase tracking-widest">
          Trusted by top companies
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-center">
          {companies.map((company) => (
            <div
              key={company.name}
              className="group flex flex-col items-center gap-2 cursor-pointer transition-all duration-300 hover:-translate-y-1"
            >
              <div
                className={`text-2xl font-bold bg-gray-50 border border-gray-100 rounded-xl py-6 px-4 w-full flex items-center justify-center group-hover:shadow-md transition-all duration-300 ${company.color} opacity-60 group-hover:opacity-100 grayscale group-hover:grayscale-0`}
              >
                {/* 
                   In a real app, replace text with actual SVG logos. 
                   For now, styled text acts as a good placeholder.
                */}
                {company.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
