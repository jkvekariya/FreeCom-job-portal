import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#0F1137] text-[#AEB4C1] py-6">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center text-sm gap-4 sm:gap-2">
        <span>© 2025 FreCom</span>
        <div className="flex gap-4">
          <Link to="/privacy" className="hover:text-white transition-colors duration-200">Privacy</Link>
          <span className="text-gray-600">·</span>
          <Link to="/terms" className="hover:text-white transition-colors duration-200">Terms</Link>
          <span className="text-gray-600">·</span>
          <Link to="/security" className="hover:text-white transition-colors duration-200">Security</Link>
        </div>
      </div>
    </footer>
  )
}
