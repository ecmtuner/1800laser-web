import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — 1800Laser",
  description:
    "Contact 1800Laser for a free graffiti removal quote. Serving NYC metro area, NJ, CT and beyond. We respond within 24 hours.",
};

export default function Contact() {
  return (
    <>
      {/* Page Header */}
      <section className="pt-32 pb-16 bg-[#0a0a0a] grid-overlay relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 60% 40%, rgba(255,61,0,0.05) 0%, transparent 60%)",
          }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <p className="text-[#FF3D00] text-xs font-semibold tracking-widest uppercase mb-3">
            Contact
          </p>
          <h1 className="text-4xl sm:text-5xl font-black text-[#f0f0f0] mb-5">
            Get a{" "}
            <span
              style={{
                color: "#FF3D00",
                textShadow: "0 0 20px rgba(255, 61, 0, 0.35)",
              }}
            >
              Free Quote
            </span>
          </h1>
          <p className="text-[#555] text-lg max-w-xl leading-relaxed">
            We respond within 24 hours. Tell us about your property and we&apos;ll
            provide a no-obligation site assessment.
          </p>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="py-20 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
            {/* Form */}
            <div>
              <form className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="form-label">Full Name</label>
                    <input
                      type="text"
                      placeholder="Jane Smith"
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="form-label">Email Address</label>
                    <input
                      type="email"
                      placeholder="jane@company.com"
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
                    <label className="form-label">Property Type</label>
                    <select className="form-input">
                      <option value="" disabled selected>
                        Select type...
                      </option>
                      <option value="commercial">Commercial</option>
                      <option value="municipal">Municipal / Government</option>
                      <option value="residential">Residential</option>
                      <option value="industrial">Industrial</option>
                      <option value="transit">Transit / Infrastructure</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="form-label">Message / Details</label>
                  <textarea
                    placeholder="Describe the graffiti — surface type, approximate square footage, location, urgency..."
                    rows={6}
                    className="form-input resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary text-center justify-center text-base py-4"
                >
                  Send Request →
                </button>

                <p className="text-[#444] text-xs text-center">
                  Form submissions are routed to our team. We respond within 24 business hours.
                </p>
              </form>
            </div>

            {/* Contact Info */}
            <div className="flex flex-col gap-6">
              {/* Phone / Email */}
              <div className="laser-card rounded-lg p-8">
                <h3 className="text-base font-bold text-[#f0f0f0] mb-5 uppercase tracking-widest text-sm">
                  Direct Contact
                </h3>
                <div className="flex flex-col gap-5">
                  <div>
                    <p className="text-[#444] text-xs uppercase tracking-widest mb-1">
                      Phone
                    </p>
                    <a
                      href="tel:2015915432"
                      className="text-2xl font-black text-[#f0f0f0] hover:text-[#00E5FF] transition-colors"
                    >
                      (201) 591-5432
                    </a>
                    <p className="text-[#444] text-xs mt-1">
                      Mon–Fri 7AM–7PM · Emergency: 24/7
                    </p>
                  </div>
                  <div className="h-px bg-[#1e1e1e]" />
                  <div>
                    <p className="text-[#444] text-xs uppercase tracking-widest mb-1">
                      Email
                    </p>
                    <a
                      href="mailto:sales@1800laser.com"
                      className="text-base font-semibold text-[#f0f0f0] hover:text-[#00E5FF] transition-colors"
                    >
                      sales@1800laser.com
                    </a>
                  </div>
                  <div className="h-px bg-[#1e1e1e]" />
                  <div>
                    <p className="text-[#444] text-xs uppercase tracking-widest mb-1">
                      Response Time
                    </p>
                    <p className="text-[#f0f0f0] font-semibold">
                      Within 24 hours
                    </p>
                  </div>
                </div>
              </div>

              {/* Location / Map placeholder */}
              <div className="laser-card rounded-lg p-8">
                <h3 className="text-sm font-bold text-[#f0f0f0] uppercase tracking-widest mb-5">
                  Location
                </h3>

                {/* Map placeholder */}
                <div
                  className="rounded-md mb-5 flex items-center justify-center relative overflow-hidden"
                  style={{
                    height: "180px",
                    background: "#0d0d0d",
                    border: "1px solid #1a1a1a",
                  }}
                >
                  <div
                    className="absolute inset-0 opacity-10 pointer-events-none"
                    style={{
                      backgroundImage:
                        "linear-gradient(rgba(0,229,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,0.3) 1px, transparent 1px)",
                      backgroundSize: "24px 24px",
                    }}
                  />
                  <div className="relative z-10 text-center">
                    <span className="text-4xl block mb-2">📍</span>
                    <p
                      className="font-bold text-sm"
                      style={{ color: "#00E5FF" }}
                    >
                      Moonachie, NJ
                    </p>
                    <p className="text-[#444] text-xs mt-1">
                      Bergen County · NYC Metro
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-2 text-sm">
                  <div className="flex items-center gap-2">
                    <span style={{ color: "#555" }}>📍</span>
                    <span className="text-[#555]">Moonachie, NJ 07074</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span style={{ color: "#555" }}>🌐</span>
                    <span className="text-[#555]">
                      Serving NYC · NJ · CT · Long Island · Hudson Valley
                    </span>
                  </div>
                </div>
              </div>

              {/* Response promise */}
              <div
                className="rounded-lg p-6"
                style={{
                  background: "rgba(0, 229, 255, 0.04)",
                  border: "1px solid rgba(0, 229, 255, 0.15)",
                }}
              >
                <div className="flex items-start gap-3">
                  <span className="text-2xl">⚡</span>
                  <div>
                    <h4
                      className="font-bold text-sm mb-1"
                      style={{ color: "#00E5FF" }}
                    >
                      Fast Response Guarantee
                    </h4>
                    <p className="text-[#555] text-sm leading-relaxed">
                      All inquiries receive a response within 24 hours. Emergency
                      graffiti situations? Call directly for same-day assessment.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
