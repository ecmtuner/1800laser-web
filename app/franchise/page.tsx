import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Franchise — 1800Laser",
  description:
    "Own a 1800Laser franchise. Bring professional laser graffiti removal to your city. Exclusive territory, TagMap data, training and support. Franchise fee from $20,000.",
};

export default function Franchise() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-[#0a0a0a] grid-overlay relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 50% 60%, rgba(0,229,255,0.06) 0%, transparent 60%)",
          }}
        />

        {/* Laser beam */}
        <div
          className="absolute bottom-1/3 left-0 right-0 overflow-hidden pointer-events-none"
          style={{ height: "1px" }}
        >
          <div
            className="laser-beam absolute h-full"
            style={{
              width: "35%",
              background:
                "linear-gradient(90deg, transparent, #00E5FF, #00E5FF, transparent)",
              boxShadow: "0 0 8px rgba(0,229,255,0.6), 0 0 16px rgba(0,229,255,0.3)",
              left: 0,
            }}
          />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-[#111] border border-[#1e1e1e] rounded-full px-4 py-2 mb-8 text-xs font-medium text-[#888] tracking-widest uppercase">
            <span
              className="w-1.5 h-1.5 rounded-full pulse-glow"
              style={{ background: "#00E5FF" }}
            />
            Franchise Opportunity · Limited Territories Available
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight leading-none mb-6">
            <span className="text-[#f0f0f0]">Own Your Territory.</span>
            <br />
            <span
              style={{
                color: "#00E5FF",
                textShadow:
                  "0 0 30px rgba(0, 229, 255, 0.4), 0 0 60px rgba(0, 229, 255, 0.15)",
              }}
            >
              Own Your Future.
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-[#666] max-w-2xl mx-auto mb-10 leading-relaxed">
            Join the 1800Laser franchise network and bring professional laser
            graffiti removal to your city. No dominant national competitor.
            First-mover advantage in every market.
          </p>
          <a href="#inquiry" className="btn-primary text-base px-8 py-4">
            Apply for a Franchise →
          </a>
        </div>
      </section>

      {/* The Opportunity */}
      <section
        className="py-20 bg-[#080808]"
        style={{ borderTop: "1px solid #1e1e1e" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#FF3D00] text-xs font-semibold tracking-widest uppercase mb-3">
              Market Opportunity
            </p>
            <h2 className="text-3xl sm:text-4xl font-black text-[#f0f0f0]">
              The Numbers Don&apos;t Lie
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                value: "$70B",
                label: "Graffiti removal industry",
                icon: "💰",
              },
              {
                value: "0",
                label: "Dominant national laser brands",
                icon: "🏁",
              },
              {
                value: "TagMap™",
                label: "Proprietary data advantage",
                icon: "🗺️",
              },
              {
                value: "Recurring",
                label: "Municipal contract revenue",
                icon: "🔁",
              },
            ].map((item) => (
              <div key={item.label} className="laser-card rounded-lg p-7 text-center">
                <span className="text-4xl mb-4 block">{item.icon}</span>
                <div
                  className="text-3xl font-black mb-2"
                  style={{
                    color: "#00E5FF",
                    textShadow: "0 0 15px rgba(0,229,255,0.4)",
                  }}
                >
                  {item.value}
                </div>
                <div className="text-[#555] text-sm">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What You Get */}
      <section className="py-20 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#FF3D00] text-xs font-semibold tracking-widest uppercase mb-3">
              The Package
            </p>
            <h2 className="text-3xl sm:text-4xl font-black text-[#f0f0f0]">
              What You Get
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                icon: "🗺️",
                title: "Exclusive Territory",
                desc: "Your zip code cluster is yours. No other 1800Laser franchisee competes in your market. Ever.",
              },
              {
                icon: "📡",
                title: "Live TagMap™ Data Feed",
                desc: "Real-time feed of new graffiti locations in your territory. Our proprietary data advantage means you know before anyone else.",
              },
              {
                icon: "🏷️",
                title: "Brand License + Marketing",
                desc: "Full use of the 1800Laser brand, website presence, marketing materials, and ad templates.",
              },
              {
                icon: "🔧",
                title: "Equipment Sourcing",
                desc: "Preferred vendor relationships and volume pricing on professional-grade laser equipment.",
              },
              {
                icon: "🎓",
                title: "2-Week Training",
                desc: "On-site training at NJ HQ plus remote sessions. Equipment operation, safety, estimating, and sales.",
              },
              {
                icon: "📋",
                title: "Operations Manual + Contracts",
                desc: "Everything documented. Contract templates, insurance guides, municipal bid templates, and SOPs.",
              },
              {
                icon: "📞",
                title: "Ongoing Support",
                desc: "Monthly franchise calls, dedicated support channel, and access to our network of franchisees.",
              },
            ].map((item) => (
              <div key={item.title} className="laser-card rounded-lg p-7">
                <span className="text-3xl mb-4 block">{item.icon}</span>
                <h3 className="text-base font-bold text-[#f0f0f0] mb-2">
                  {item.title}
                </h3>
                <p className="text-[#555] text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Investment */}
      <section
        className="py-20 bg-[#080808]"
        style={{ borderTop: "1px solid #1e1e1e" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#FF3D00] text-xs font-semibold tracking-widest uppercase mb-3">
              Investment
            </p>
            <h2 className="text-3xl sm:text-4xl font-black text-[#f0f0f0]">
              Numbers at a Glance
            </h2>
          </div>

          <div className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              {
                label: "Franchise Fee",
                value: "$20,000",
                note: "One-time",
                color: "#FF3D00",
              },
              {
                label: "Total Startup Cost",
                value: "$35K–$75K",
                note: "Includes equipment & working capital",
                color: "#FF3D00",
              },
              {
                label: "Year 1 Projected Revenue",
                value: "$80K–$180K",
                note: "Based on territory size",
                color: "#00E5FF",
              },
              {
                label: "Royalty",
                value: "8%",
                note: "Of gross revenue",
                color: "#00E5FF",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-lg p-7"
                style={{
                  background: "#111",
                  border: "1px solid #1e1e1e",
                }}
              >
                <div className="text-[#555] text-xs uppercase tracking-widest mb-2">
                  {item.label}
                </div>
                <div
                  className="text-4xl font-black mb-1"
                  style={{
                    color: item.color,
                    textShadow: `0 0 15px ${item.color}66`,
                  }}
                >
                  {item.value}
                </div>
                <div className="text-[#444] text-xs">{item.note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-20 bg-[#0a0a0a]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#FF3D00] text-xs font-semibold tracking-widest uppercase mb-3">
              The Path
            </p>
            <h2 className="text-3xl sm:text-4xl font-black text-[#f0f0f0]">
              Franchise Steps
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            {[
              {
                n: "01",
                title: "Submit Inquiry",
                desc: "Fill out the form below. Tell us about yourself and your target market.",
              },
              {
                n: "02",
                title: "Discovery Call",
                desc: "30-minute call with our franchise team. We'll walk you through the opportunity and answer all your questions.",
              },
              {
                n: "03",
                title: "Review FDD",
                desc: "Receive and review the Franchise Disclosure Document. We encourage you to involve your attorney.",
              },
              {
                n: "04",
                title: "Sign Agreement + Pay Fee",
                desc: "Execute the franchise agreement and pay the franchise fee. Your territory is now locked.",
              },
              {
                n: "05",
                title: "Training + Territory Activation",
                desc: "2-week training program at our NJ HQ. Equipment setup, operations, and sales training.",
              },
              {
                n: "06",
                title: "Launch!",
                desc: "Go live in your territory with full marketing support, TagMap access, and our team behind you.",
              },
            ].map((step) => (
              <div
                key={step.n}
                className="flex items-start gap-5 p-6 rounded-lg"
                style={{
                  background: "#111",
                  border: "1px solid #1e1e1e",
                }}
              >
                <div
                  className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-xs font-black"
                  style={{
                    background: "#0d0d0d",
                    border: "1px solid #00E5FF",
                    color: "#00E5FF",
                    boxShadow: "0 0 10px rgba(0,229,255,0.2)",
                  }}
                >
                  {step.n}
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#f0f0f0] mb-1">
                    {step.title}
                  </h3>
                  <p className="text-[#555] text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry Form */}
      <section
        id="inquiry"
        className="py-20 bg-[#080808]"
        style={{ borderTop: "1px solid #1e1e1e" }}
      >
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-[#FF3D00] text-xs font-semibold tracking-widest uppercase mb-3">
              Apply Now
            </p>
            <h2 className="text-3xl sm:text-4xl font-black text-[#f0f0f0] mb-4">
              Start Your Franchise Journey
            </h2>
            <p className="text-[#555] text-sm">
              A complete FDD will be provided prior to any franchise agreement.
            </p>
          </div>

          <form className="flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  placeholder="John Smith"
                  className="form-input"
                />
              </div>
              <div>
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  className="form-input"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="form-label">Phone Number</label>
                <input
                  type="tel"
                  placeholder="(555) 555-5555"
                  className="form-input"
                />
              </div>
              <div>
                <label className="form-label">City / State</label>
                <input
                  type="text"
                  placeholder="Chicago, IL"
                  className="form-input"
                />
              </div>
            </div>

            <div>
              <label className="form-label">Tell Us About Yourself</label>
              <textarea
                placeholder="Tell us about your background, why you're interested in 1800Laser, and your target market..."
                rows={5}
                className="form-input resize-none"
              />
            </div>

            <button
              type="submit"
              className="btn-primary text-center justify-center text-base py-4"
            >
              Submit Franchise Inquiry →
            </button>

            <p className="text-[#444] text-xs text-center leading-relaxed">
              By submitting this form you agree to be contacted by 1800Laser regarding
              franchise opportunities. A complete FDD will be provided prior to any
              franchise agreement. Form submissions are currently being collected via
              email.
            </p>
          </form>
        </div>
      </section>
    </>
  );
}
