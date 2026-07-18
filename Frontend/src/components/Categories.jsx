import {
  IconBrush,
  IconCode,
  IconShieldLock,
  IconChartBar,
  IconDeviceMobile,
  IconWriting,
  IconDatabase,
  IconHeadset
} from "@tabler/icons-react";
import { useNavigate } from "react-router-dom";

const categories = [
  { name: "Design", icon: IconBrush, jobs: "230+ Jobs", color: "bg-purple-100 text-purple-600" },
  { name: "Development", icon: IconCode, jobs: "500+ Jobs", color: "bg-blue-100 text-blue-600" },
  { name: "Security", icon: IconShieldLock, jobs: "120+ Jobs", color: "bg-red-100 text-red-600" },
  { name: "Marketing", icon: IconChartBar, jobs: "150+ Jobs", color: "bg-yellow-100 text-yellow-600" },
  { name: "Mobile Apps", icon: IconDeviceMobile, jobs: "300+ Jobs", color: "bg-green-100 text-green-600" },
  { name: "Content Writing", icon: IconWriting, jobs: "80+ Jobs", color: "bg-pink-100 text-pink-600" },
  { name: "Data Science", icon: IconDatabase, jobs: "200+ Jobs", color: "bg-indigo-100 text-indigo-600" },
  { name: "Support", icon: IconHeadset, jobs: "100+ Jobs", color: "bg-orange-100 text-orange-600" },
];

export default function Categories() {
  const navigate = useNavigate();

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold text-[#0F1137] mb-2">
              Browse by Category
            </h2>
            <p className="text-[#AEB4C1]">Find the job that’s perfect for you.</p>
          </div>
          <button
            onClick={() => navigate('/remote-jobs?category=All')}
            className="hidden sm:block text-[#1A75E8] font-semibold hover:underline"
          >
            View All Categories &rarr;
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.name}
              onClick={() => navigate(`/remote-jobs?category=${encodeURIComponent(cat.name)}`)}
              className="group p-6 rounded-2xl border border-gray-100 bg-white hover:border-[#1A75E8]/30 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300 cursor-pointer flex flex-col items-start gap-4"
            >
              <div className={`p-3 rounded-xl ${cat.color} group-hover:scale-110 transition-transform duration-300`}>
                <cat.icon size={28} stroke={1.5} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#0F1137] group-hover:text-[#1A75E8] transition-colors">
                  {cat.name}
                </h3>
                <p className="text-sm text-[#AEB4C1] mt-1">{cat.jobs}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <button
            onClick={() => navigate('/remote-jobs?category=All')}
            className="text-[#1A75E8] font-semibold hover:underline"
          >
            View All Categories &rarr;
          </button>
        </div>
      </div>
    </section>
  );
}
