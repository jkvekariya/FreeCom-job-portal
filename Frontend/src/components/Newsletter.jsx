import { IconMail } from "@tabler/icons-react";

export default function Newsletter() {
  return (
    <section className="py-20 bg-[#F5F6F8]">
      <div className="max-w-xl mx-auto px-6 text-center">
        <div className="mb-6 flex justify-center">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-[#1A75E8]">
            <IconMail size={24} />
          </div>
        </div>

        <h2 className="text-2xl font-bold text-[#0F1137] mb-3">
          Subscribe to our Newsletter
        </h2>
        <p className="text-gray-500 mb-8">
          Get the latest job updates and company news delivered to your inbox.
        </p>

        <form className="flex gap-2">
          <input
            type="email"
            placeholder="Enter your email address"
            className="flex-1 px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#1A75E8]/20 focus:border-[#1A75E8] transition-all bg-white"
          />
          <button
            type="submit"
            className="bg-[#1A75E8] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#1557b0] transition-colors"
          >
            Subscribe
          </button>
        </form>

        <p className="text-xs text-gray-400 mt-4">
          We respect your privacy. Unsubscribe at any time.
        </p>
      </div>
    </section>
  )
}
