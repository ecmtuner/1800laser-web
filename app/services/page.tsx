import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services — 1800Laser",
  description:
    "Professional laser graffiti removal services for commercial buildings, transit infrastructure, municipal properties, industrial facilities, and specialty surfaces.",
};

const services = [
  {
    icon: "🏢",
    title: "Commercial Buildings",
    tagline: "Your property. Your brand. Protected.",
    description:
      "Graffiti on your business sends the wrong message to customers and clients. We remove it completely — without damaging your facade or disrupting operations.",
    bullets: [
      "Office buildings & corporate campuses",
      "Retail storefronts & shopping centers",
      "Restaurants, hotels & hospitality",
      "Parking garages & mixed-use structures",
      "Rapid response — often same-day or next-day",
    ],
    pricing: "Starting at $5/sq ft — free quote within 24h",
    color: "#00E5FF",
  },
  {
    icon: "🚇",
    title: "Transit & Infrastructure",
    tagline: "High-visibility surfaces demand high-quality removal.",
    description:
      "Transit authorities and infrastructure managers need speed, professionalism, and results. We mobilize 24/7 and work around your operational schedule.",
    bullets: [
      "Subway stations & rail platforms",
      "Bridges, overpasses & highway structures",
      "Bus depots & transit vehicles",
      "Highway signage & barriers",
      "24/7 emergency mobilization available",
    ],
    pricing: "Municipal pricing available — contact for details",
    color: "#00E5FF",
  },
  {
    icon: "🏘️",
    title: "Municipal Contracts",
    tagline: "City-scale solutions. Government-grade reliability.",
    description:
      "We partner with municipalities for ongoing graffiti abatement programs. Volume pricing, SLA agreements, and full insurance on file.",
    bullets: [
      "City & county government partnerships",
      "Volume pricing for high-frequency programs",
      "Response time SLA available",
      "Insurance certificates on file",
      "Contract templates ready to execute",
    ],
    pricing: "Custom contract pricing — volume discounts available",
    color: "#00E5FF",
  },
  {
    icon: "🏭",
    title: "Industrial Facilities",
    tagline: "Large surfaces. Large equipment. Large results.",
    description:
      "Industrial facilities present unique challenges — vast surface areas, sensitive machinery nearby, and zero tolerance for downtime. We have the fleet and expertise to handle it.",
    bullets: [
      "Warehouses & distribution centers",
      "Loading docks & freight terminals",
      "Manufacturing plants",
      "Large-scale surface coverage",
      "Fleet of equipment for oversized jobs",
    ],
    pricing: "Project-based pricing — free assessment included",
    color: "#00E5FF",
  },
  {
    icon: "🪨",
    title: "Specialty Surfaces",
    tagline: "Delicate surfaces demand precision.",
    description:
      "Historic buildings, ornate stonework, and specialty materials require expert calibration. Our laser parameters are tuned for each material type — no guesswork.",
    bullets: [
      "Historic brick & natural stone",
      "Metal, glass & acrylic",
      "Painted surfaces (color-match assessment)",
      "Sandstone, marble & granite",
      "Equipment calibrated per surface type",
    ],
    pricing: "Assessment required — contact us for specialty quote",
    color: "#FF3D00",
  },
];

export default function Services() {
  return (
    <>
      {/* Page Header */}
      <section className="pt-32 pb-16 bg-[#0a0a0a] grid-overlay relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 30% 50%, rgba(0,229,255,0.05) 0%, transparent 60%)",
          }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <p className="text-[#FF3D00] text-xs font-semibold tracking-widest uppercase mb-3">
            Services
          </p>
          <h1 className="text-4xl sm:text-5xl font-black text-[#f0f0f0] mb-5">
            Every Surface.{" "}
            <span
              style={{
                color: "#00E5FF",
                textShadow: "0 0 20px rgba(0, 229, 255, 0.35)",
              }}
            >
              Every Scale.
            </span>
          </h1>
          <p className="text-[#555] text-lg max-w-2xl leading-relaxed">
            From a single storefront to a city-wide abatement contract — 1800Laser
            delivers professional-grade results with zero chemicals and zero surface
            damage.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-lg overflow-hidden"
              style={{
                background: "#111",
                border: "1px solid #1e1e1e",
              }}
            >
              <div className="p-8 md:p-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
                {/* Left */}
                <div>
                  <div className="flex items-center gap-4 mb-5">
                    <span className="text-5xl">{service.icon}</span>
                    <div>
                      <h2
                        className="text-2xl font-black"
                        style={{ color: "#f0f0f0" }}
                      >
                        {service.title}
                      </h2>
                      <p
                        className="text-sm mt-0.5"
                        style={{ color: service.color }}
                      >
                        {service.tagline}
                      </p>
                    </div>
                  </div>
                  <p className="text-[#777] leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <Link href="/contact" className="btn-primary inline-flex">
                    Get a Quote →
                  </Link>
                </div>

                {/* Right */}
                <div>
                  {/* Placeholder before/after visual */}
                  <div
                    className="rounded-md p-6 mb-6"
                    style={{
                      background: "#0d0d0d",
                      border: "1px solid #1a1a1a",
                    }}
                  >
                    <div className="grid grid-cols-2 gap-3 mb-2">
                      <div
                        className="h-20 rounded flex items-center justify-center text-xs text-[#333] font-medium"
                        style={{
                          background:
                            "linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%)",
                          border: "1px solid #222",
                        }}
                      >
                        BEFORE
                      </div>
                      <div
                        className="h-20 rounded flex items-center justify-center text-xs font-medium"
                        style={{
                          background:
                            "linear-gradient(135deg, #0d1a1a 0%, #050d0d 100%)",
                          border: "1px solid rgba(0,229,255,0.15)",
                          color: "#00E5FF",
                          textShadow: "0 0 8px rgba(0,229,255,0.5)",
                        }}
                      >
                        AFTER
                      </div>
                    </div>
                    <p className="text-[#333] text-xs text-center">
                      Before / After — Portfolio photos coming soon
                    </p>
                  </div>

                  {/* Bullets */}
                  <ul className="flex flex-col gap-2.5 mb-5">
                    {service.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span
                          className="mt-1 shrink-0"
                          style={{ color: "#00E5FF" }}
                        >
                          ✓
                        </span>
                        <span className="text-[#888] text-sm">{b}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Pricing */}
                  <div
                    className="rounded px-4 py-3 text-sm"
                    style={{
                      background: "rgba(255, 61, 0, 0.05)",
                      border: "1px solid rgba(255, 61, 0, 0.2)",
                    }}
                  >
                    <span className="text-[#FF3D00] font-semibold">
                      💰 {service.pricing}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-20 bg-[#080808]"
        style={{ borderTop: "1px solid #1e1e1e" }}
      >
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-black text-[#f0f0f0] mb-4">
            Not sure which service fits?
          </h2>
          <p className="text-[#555] mb-8 leading-relaxed">
            Contact us for a free on-site assessment. We&apos;ll evaluate your surface,
            recommend the right approach, and provide a no-obligation quote.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:2015915432" className="btn-primary">
              📞 Call (201) 591-5432
            </a>
            <Link href="/contact" className="btn-outline">
              Submit a Request
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
