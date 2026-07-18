export default function CTA() {
  return (
    <section className="py-20 bg-[#F5F6F8]">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        
        <img
          src="https://illustrations.popsy.co/blue/business-plan.svg"
          alt="Hire employee illustration"
        />

        <div>
          <h2 className="text-3xl font-bold text-[#0F1137] leading-tight">
            Open an Ad For a<br />Great Employee
          </h2>

          <p className="mt-4 text-[#AEB4C1] max-w-md">
            Find the most suitable candidate worldwide.
          </p>

          <button className="mt-6 px-6 py-3 bg-[#1A75E8] text-white rounded-md hover:opacity-90">
            Get Started
          </button>
        </div>
      </div>
    </section>
  )
}
