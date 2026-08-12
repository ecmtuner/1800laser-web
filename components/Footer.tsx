import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#080808] border-t border-[#1e1e1e] mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="inline-block mb-4">
              <span
                className="text-3xl font-black"
                style={{
                  color: "#00E5FF",
                  textShadow:
                    "0 0 10px rgba(0, 229, 255, 0.6), 0 0 20px rgba(0, 229, 255, 0.3)",
                }}
              >
                1800
              </span>
              <span className="text-3xl font-black text-[#f0f0f0]">Laser</span>
            </Link>
            <p className="text-[#555] text-sm mb-6 max-w-xs leading-relaxed">
              Gone in One Pass.™ Professional laser graffiti removal for
              commercial, municipal, and industrial clients.
            </p>
            <div className="flex flex-col gap-2">
              <a
                href="tel:2015915432"
                className="text-[#f0f0f0] font-semibold hover:text-[#00E5FF] transition-colors text-sm"
              >
                📞 (201) 591-5432
              </a>
              <a
                href="mailto:sales@1800laser.com"
                className="text-[#888] hover:text-[#00E5FF] transition-colors text-sm"
              >
                ✉ sales@1800laser.com
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[#f0f0f0] font-semibold text-sm uppercase tracking-widest mb-4">
              Company
            </h4>
            <ul className="flex flex-col gap-2.5">
              {[
                { href: "/", label: "Home" },
                { href: "/services", label: "Services" },
                { href: "/about", label: "About" },
                { href: "/franchise", label: "Franchise" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#555] hover:text-[#f0f0f0] transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-[#f0f0f0] font-semibold text-sm uppercase tracking-widest mb-4">
              Services
            </h4>
            <ul className="flex flex-col gap-2.5">
              {[
                "Commercial Buildings",
                "Transit & Infrastructure",
                "Municipal Contracts",
                "Industrial Facilities",
                "Specialty Surfaces",
              ].map((service) => (
                <li key={service}>
                  <Link
                    href="/services"
                    className="text-[#555] hover:text-[#f0f0f0] transition-colors text-sm"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#1e1e1e] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#333] text-sm">
            © 2026 1800Laser. All rights reserved.
          </p>
          <p className="text-[#333] text-sm">
            Proudly serving NYC, NJ, CT and beyond
          </p>
        </div>
      </div>
    </footer>
  );
}
