import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0a] grid-overlay">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#0a0a0a] to-[#050505]" />

        {/* Radial glow behind text */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] rounded-full opacity-10 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse, #00E5FF 0%, transparent 70%)",
          }}
        />

        {/* Animated laser beam */}
        <div className="absolute bottom-[38%] left-0 right-0 overflow-hidden pointer-events-none" style={{ height: "2px" }}>
          <div
            className="laser-beam absolute h-full"
            style={{
              width: "40%",
              background:
                "linear-gradient(90deg, transparent, #00E5FF, #00E5FF, transparent)",
              boxShadow:
                "0 0 8px 2px rgba(0, 229, 255, 0.6), 0 0 20px 4px rgba(0, 229, 255, 0.3)",
              left: 0,
            }}
          />
        </div>

        {/* Second beam — delayed */}
        <div className="absolute bottom-[36%] left-0 right-0 overflow-hidden pointer-events-none" style={{ height: "1px" }}>
          <div
            className="absolute h-full"
            style={{
              width: "25%",
              background:
                "linear-gradient(90deg, transparent, #FF3D00, #FF3D00, transparent)",
              boxShadow:
                "0 0 6px 1px rgba(255, 61, 0, 0.5), 0 0 14px 2px rgba(255, 61, 0, 0.2)",
              left: 0,
              animation: "laserSweep 5s ease-in-out 1.5s infinite",
            }}
          />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-[#111] border border-[#1e1e1e] rounded-full px-4 py-2 mb-8 text-xs font-medium text-[#888] tracking-widest uppercase">
            <span
              className="w-1.5 h-1.5 rounded-full pulse-glow"
              style={{ background: "#00E5FF" }}
            />
            NYC Metro Area · No Chemicals · No Damage
          </div>

          {/* Main headline */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-none mb-6">
            <span className="text-[#f0f0f0]">Graffiti Gone.</span>
            <br />
            <span
              style={{
                color: "#FF3D00",
                textShadow:
                  "0 0 40px rgba(255, 61, 0, 0.4), 0 0 80px rgba(255, 61, 0, 0.15)",
              }}
            >
              In One Pass.
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-[#888] max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            Professional laser removal for buildings, transit, infrastructure &amp; private
            property. No chemicals. No damage. No trace.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href="#contact" className="btn-primary text-base px-8 py-4">
              Get a Free Quote →
            </a>
            <Link href="/franchise" className="btn-outline text-base px-8 py-4">
              Franchise Opportunities
            </Link>
          </div>

          {/* Trust bar */}
          <div className="mt-16 flex flex-wrap justify-center gap-x-8 gap-y-3">
            {[
              "✓ No Chemicals",
              "✓ No Surface Damage",
              "✓ Eco-Friendly",
              "✓ Insured & Licensed",
            ].map((item) => (
              <span
                key={item}
                className="text-sm font-medium text-[#555] tracking-wide"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <span className="text-[10px] uppercase tracking-widest text-[#555]">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-[#555] to-transparent" />
        </div>
      </section>

      {/* ── VIDEO ───────────────────────────────────────────────────────── */}
      <section className="py-24 bg-[#050505]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#00E5FF] mb-4">See It In Action</p>
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
            Watch Laser Cleaning Live
          </h2>
          <p className="text-[#888] text-lg mb-10 max-w-2xl mx-auto">
            No chemicals. No abrasives. No surface damage. Just a focused laser beam that vaporizes contaminants on contact — graffiti, rust, paint, and more.
          </p>
          <div className="relative w-full rounded-2xl overflow-hidden border border-[#1e1e1e] shadow-2xl"
            style={{ paddingTop: "56.25%", boxShadow: "0 0 60px rgba(0,229,255,0.08)" }}>
            <iframe
              className="absolute inset-0 w-full h-full"
              src="https://www.youtube-nocookie.com/embed/ElAHAUH72HA?si=f-EfAT-UCMGzlxUL&controls=0&start=18"
              title="Laser Cleaning in Action"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* ── WHY LASER ───────────────────────────────────────────────────── */}
      <section className="py-24 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#FF3D00] text-xs font-semibold tracking-widest uppercase mb-3">
              The Smart Choice
            </p>
            <h2 className="text-3xl sm:text-4xl font-black text-[#f0f0f0]">
              Why Laser Removal?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Chemical */}
            <div className="laser-card rounded-lg p-8">
              <div className="text-3xl mb-4">❌</div>
              <h3 className="text-lg font-bold text-[#f0f0f0] mb-3">
                Chemical Removal
              </h3>
              <p className="text-[#555] text-sm leading-relaxed">
                Toxic runoff, surface staining, EPA compliance issues. Hazardous
                to workers and the environment — banned in many municipalities.
              </p>
            </div>

            {/* Pressure washing */}
            <div className="laser-card rounded-lg p-8">
              <div className="text-3xl mb-4">❌</div>
              <h3 className="text-lg font-bold text-[#f0f0f0] mb-3">
                Pressure Washing
              </h3>
              <p className="text-[#555] text-sm leading-relaxed">
                Damage to brick, stone, and mortar. Excessive water waste.
                Incomplete removal that leaves ghost images and staining.
              </p>
            </div>

            {/* 1800Laser */}
            <div
              className="rounded-lg p-8 relative overflow-hidden"
              style={{
                background: "#0f1a1a",
                border: "1px solid rgba(0, 229, 255, 0.25)",
                boxShadow: "0 0 30px rgba(0, 229, 255, 0.06)",
              }}
            >
              <div className="text-3xl mb-4">✅</div>
              <h3
                className="text-lg font-bold mb-3"
                style={{ color: "#00E5FF" }}
              >
                1800Laser
              </h3>
              <p className="text-[#888] text-sm leading-relaxed">
                Zero chemicals. Zero surface damage. Complete removal in a single
                pass. Precise, eco-friendly, and safe for any surface — including
                historic stone and metal.
              </p>
              {/* Corner accent */}
              <div
                className="absolute top-0 right-0 w-16 h-16 opacity-20"
                style={{
                  background:
                    "radial-gradient(circle at top right, #00E5FF, transparent 70%)",
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES PREVIEW ─────────────────────────────────────────────── */}
      <section className="py-24 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#FF3D00] text-xs font-semibold tracking-widest uppercase mb-3">
              What We Do
            </p>
            <h2 className="text-3xl sm:text-4xl font-black text-[#f0f0f0]">
              Every Surface. Every Scale.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: "🏢",
                title: "Commercial Buildings",
                desc: "Office buildings, storefronts, restaurants & hotels.",
              },
              {
                icon: "🚇",
                title: "Transit & Infrastructure",
                desc: "Subway stations, bridges, overpasses & signage.",
              },
              {
                icon: "🏘️",
                title: "Municipal Contracts",
                desc: "City/town partnerships with volume pricing & SLA.",
              },
              {
                icon: "🏭",
                title: "Industrial Facilities",
                desc: "Warehouses, loading docks & large-scale operations.",
              },
            ].map((service) => (
              <Link
                key={service.title}
                href="/services"
                className="laser-card rounded-lg p-7 group flex flex-col"
              >
                <span className="text-4xl mb-5 block">{service.icon}</span>
                <h3 className="text-base font-bold text-[#f0f0f0] mb-2 group-hover:text-[#00E5FF] transition-colors">
                  {service.title}
                </h3>
                <p className="text-[#555] text-sm leading-relaxed flex-1">
                  {service.desc}
                </p>
                <span className="text-[#FF3D00] text-sm font-medium mt-4 flex items-center gap-1 group-hover:gap-2 transition-all">
                  Learn more <span>→</span>
                </span>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/services" className="btn-outline">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────────────────── */}
      <section className="py-24 bg-[#080808]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#FF3D00] text-xs font-semibold tracking-widest uppercase mb-3">
              Simple Process
            </p>
            <h2 className="text-3xl sm:text-4xl font-black text-[#f0f0f0]">
              How It Works
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connecting line (desktop) */}
            <div className="hidden md:block absolute top-8 left-[16.66%] right-[16.66%] h-px bg-gradient-to-r from-transparent via-[#1e1e1e] to-transparent" />

            {[
              {
                icon: "📞",
                step: "01",
                title: "Call or Request Online",
                desc: "We assess your site and provide a free quote within 24 hours.",
              },
              {
                icon: "🔬",
                step: "02",
                title: "We Mobilize",
                desc: "Our team arrives with professional-grade laser equipment. Fully insured.",
              },
              {
                icon: "✨",
                step: "03",
                title: "Gone in One Pass",
                desc: "Graffiti removed completely — surfaces restored to original condition.",
              },
            ].map((step) => (
              <div key={step.step} className="flex flex-col items-center text-center relative">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center text-2xl mb-5 relative z-10"
                  style={{
                    background: "#111",
                    border: "1px solid #1e1e1e",
                  }}
                >
                  {step.icon}
                </div>
                <span className="text-[#FF3D00] text-xs font-bold tracking-widest uppercase mb-2">
                  Step {step.step}
                </span>
                <h3 className="text-lg font-bold text-[#f0f0f0] mb-3">
                  {step.title}
                </h3>
                <p className="text-[#555] text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS BAR ────────────────────────────────────────────────────── */}
      <section
        className="py-16 relative overflow-hidden"
        style={{ background: "#0f0f0f", borderTop: "1px solid #1e1e1e", borderBottom: "1px solid #1e1e1e" }}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "5,000+", label: "sq ft removed" },
              { value: "200+", label: "satisfied clients" },
              { value: "0", label: "chemicals used" },
              { value: "100%", label: "surface safe" },
            ].map((stat) => (
              <div key={stat.label}>
                <div
                  className="text-4xl font-black mb-2"
                  style={{
                    color: "#00E5FF",
                    textShadow:
                      "0 0 20px rgba(0, 229, 255, 0.4)",
                  }}
                >
                  {stat.value}
                </div>
                <div className="text-[#555] text-sm uppercase tracking-widest font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FRANCHISE TEASER ─────────────────────────────────────────────── */}
      <section className="py-24 bg-[#0a0a0a]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[#FF3D00] text-xs font-semibold tracking-widest uppercase mb-3">
            Franchise Opportunity
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-[#f0f0f0] mb-5">
            Own Your Territory.
            <br />
            <span
              style={{
                color: "#00E5FF",
                textShadow: "0 0 20px rgba(0, 229, 255, 0.35)",
              }}
            >
              Own Your Future.
            </span>
          </h2>
          <p className="text-[#555] text-base max-w-xl mx-auto mb-8 leading-relaxed">
            The $70B graffiti removal industry has no dominant national brand. Be
            first in your city. Franchise fee starts at $20,000.
          </p>
          <Link href="/franchise" className="btn-primary text-base px-8 py-4">
            Explore Franchise →
          </Link>
        </div>
      </section>

      {/* ── CTA BANNER ───────────────────────────────────────────────────── */}
      <section
        id="contact"
        className="py-20 relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #100a0a 0%, #0a0a10 100%)",
          borderTop: "1px solid #1e1e1e",
        }}
      >
        {/* Glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(255,61,0,0.06) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-4xl sm:text-5xl font-black text-[#f0f0f0] mb-4">
            Ready to remove it?
          </h2>
          <p className="text-[#555] mb-10 text-lg">
            Call us for a free on-site assessment within 24 hours.
          </p>
          <a
            href="tel:2015915432"
            className="btn-primary text-xl px-10 py-5 inline-flex items-center gap-3"
          >
            📞 Call (201) 591-5432
          </a>
          <div className="mt-6">
            <Link
              href="/contact"
              className="text-[#555] hover:text-[#f0f0f0] transition-colors text-sm underline underline-offset-4"
            >
              Or submit a request online →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
