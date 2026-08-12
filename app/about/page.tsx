import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About — 1800Laser",
  description:
    "Born in the NYC metro area, built for the toughest graffiti markets in the world. Learn about 1800Laser's mission, technology, and team.",
};

export default function About() {
  return (
    <>
      {/* Page Header */}
      <section className="pt-32 pb-16 bg-[#0a0a0a] grid-overlay relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 70% 50%, rgba(255,61,0,0.05) 0%, transparent 60%)",
          }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <p className="text-[#FF3D00] text-xs font-semibold tracking-widest uppercase mb-3">
            About
          </p>
          <h1 className="text-4xl sm:text-5xl font-black text-[#f0f0f0] mb-5">
            Built for the{" "}
            <span
              style={{
                color: "#FF3D00",
                textShadow: "0 0 20px rgba(255, 61, 0, 0.35)",
              }}
            >
              Toughest Markets.
            </span>
          </h1>
          <p className="text-[#555] text-lg max-w-2xl leading-relaxed">
            Born in the NYC metro area. Proven on the most demanding surfaces in
            the most graffiti-hit environment in America.
          </p>
        </div>
      </section>

      {/* Origin Story */}
      <section className="py-20 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-black text-[#f0f0f0] mb-6">
                Our Origin
              </h2>
              <div className="flex flex-col gap-4 text-[#666] leading-relaxed">
                <p>
                  1800Laser was founded in Moonachie, New Jersey — just across the
                  Hudson from one of the most graffiti-impacted urban environments
                  in the world. We watched property owners struggle with chemical
                  treatments that left stains, pressure washing that damaged
                  irreplaceable brickwork, and endless cycles of incomplete removal.
                </p>
                <p>
                  We knew there was a better way. Laser ablation technology, long
                  used in industrial cleaning, was the answer — but it had never been
                  properly packaged for the commercial graffiti market. We changed that.
                </p>
                <p>
                  Today, 1800Laser serves municipal, commercial, and industrial
                  clients across the NYC metro area — and is expanding nationally
                  through our franchise network.
                </p>
              </div>
            </div>

            {/* Visual placeholder */}
            <div
              className="rounded-lg p-10 flex flex-col items-center justify-center text-center relative overflow-hidden"
              style={{
                background: "#111",
                border: "1px solid #1e1e1e",
                minHeight: "320px",
              }}
            >
              <div
                className="absolute inset-0 pointer-events-none opacity-30"
                style={{
                  background:
                    "radial-gradient(ellipse at center, #00E5FF 0%, transparent 70%)",
                  filter: "blur(60px)",
                }}
              />
              <div className="relative z-10">
                <span className="text-6xl mb-4 block">🌆</span>
                <p
                  className="text-2xl font-black"
                  style={{ color: "#00E5FF", textShadow: "0 0 20px rgba(0,229,255,0.4)" }}
                >
                  Moonachie, NJ
                </p>
                <p className="text-[#555] mt-2 text-sm">
                  Serving NYC metro · NJ · CT and beyond
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section
        className="py-20 bg-[#080808]"
        style={{ borderTop: "1px solid #1e1e1e", borderBottom: "1px solid #1e1e1e" }}
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[#FF3D00] text-xs font-semibold tracking-widest uppercase mb-4">
            Mission
          </p>
          <blockquote
            className="text-2xl sm:text-3xl font-bold leading-snug"
            style={{ color: "#f0f0f0" }}
          >
            &ldquo;We believe property owners deserve a{" "}
            <span style={{ color: "#00E5FF" }}>chemical-free</span>,{" "}
            <span style={{ color: "#00E5FF" }}>damage-free</span> solution to
            graffiti vandalism &mdash; and we&apos;ve built the company to deliver it at
            scale.&rdquo;
          </blockquote>
        </div>
      </section>

      {/* Technology */}
      <section className="py-20 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#FF3D00] text-xs font-semibold tracking-widest uppercase mb-3">
              The Science
            </p>
            <h2 className="text-3xl sm:text-4xl font-black text-[#f0f0f0]">
              How Laser Removal Works
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: "⚡",
                title: "Laser Ablation",
                desc: "High-intensity pulsed laser energy is directed at the graffiti. The paint or coating absorbs the energy and is instantly vaporized — without heating the substrate underneath.",
              },
              {
                icon: "🎯",
                title: "Surface Precision",
                desc: "Our technicians calibrate wavelength, pulse duration, and energy density for each specific surface type. Historic stone gets gentle settings. Metal gets full power. Every job is tuned.",
              },
              {
                icon: "♻️",
                title: "Zero Waste",
                desc: "No chemicals. No wastewater runoff. The ablated material is captured by our integrated filtration system. EPA-friendly by design — not by accident.",
              },
            ].map((item) => (
              <div key={item.title} className="laser-card rounded-lg p-8">
                <span className="text-4xl mb-5 block">{item.icon}</span>
                <h3 className="text-lg font-bold text-[#f0f0f0] mb-3">
                  {item.title}
                </h3>
                <p className="text-[#555] text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section
        className="py-20 bg-[#080808]"
        style={{ borderTop: "1px solid #1e1e1e" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#FF3D00] text-xs font-semibold tracking-widest uppercase mb-3">
              The Team
            </p>
            <h2 className="text-3xl sm:text-4xl font-black text-[#f0f0f0]">
              Certified Technicians
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                initials: "Field",
                role: "Lead Technician",
                desc: "Our certified technicians undergo rigorous equipment training and surface material certification before their first job.",
              },
              {
                initials: "Ops",
                role: "Operations Manager",
                desc: "Each job is coordinated by an operations specialist who manages scheduling, permitting, and client communication.",
              },
              {
                initials: "Est.",
                role: "Site Assessment Team",
                desc: "Before any job, our estimators assess surface type, paint composition, and logistics to ensure perfect results.",
              },
            ].map((member) => (
              <div key={member.role} className="laser-card rounded-lg p-8 text-center">
                <div
                  className="w-16 h-16 rounded-full mx-auto mb-5 flex items-center justify-center text-sm font-bold"
                  style={{
                    background: "#1a1a1a",
                    border: "1px solid #2a2a2a",
                    color: "#555",
                  }}
                >
                  {member.initials}
                </div>
                <h3 className="text-base font-bold text-[#f0f0f0] mb-1">
                  {member.role}
                </h3>
                <p className="text-[#555] text-sm leading-relaxed">{member.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage + Certifications */}
      <section className="py-20 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Coverage */}
            <div className="laser-card rounded-lg p-8">
              <h3 className="text-xl font-black text-[#f0f0f0] mb-5">
                🗺️ Coverage Area
              </h3>
              <ul className="flex flex-col gap-3">
                {[
                  "New York City (all 5 boroughs)",
                  "Northern New Jersey",
                  "Connecticut",
                  "Long Island",
                  "Hudson Valley",
                  "Expanding nationally via franchise",
                ].map((area) => (
                  <li key={area} className="flex items-center gap-2.5">
                    <span style={{ color: "#00E5FF" }}>✓</span>
                    <span className="text-[#777] text-sm">{area}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Certifications */}
            <div className="laser-card rounded-lg p-8">
              <h3 className="text-xl font-black text-[#f0f0f0] mb-5">
                🏅 Credentials
              </h3>
              <ul className="flex flex-col gap-3">
                {[
                  "Fully Insured — General Liability & Workers Comp",
                  "Licensed in New Jersey & New York",
                  "EPA Compliant Operations",
                  "OSHA Safety Certified Technicians",
                  "Insurance Certificates Available on Request",
                  "Contract Templates Ready for Municipal Partners",
                ].map((cert) => (
                  <li key={cert} className="flex items-center gap-2.5">
                    <span style={{ color: "#FF3D00" }}>✓</span>
                    <span className="text-[#777] text-sm">{cert}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-20 bg-[#080808]"
        style={{ borderTop: "1px solid #1e1e1e" }}
      >
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-black text-[#f0f0f0] mb-4">
            Ready to work with us?
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-primary">
              Get a Free Quote
            </Link>
            <Link href="/franchise" className="btn-outline">
              Franchise Inquiries
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
