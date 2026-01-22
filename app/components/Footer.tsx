export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#020617] via-[#0f172a] to-[#020617]
                        text-slate-300 pt-20 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 grid gap-14 md:grid-cols-4">

        {/* ================= BRAND ================= */}
        <div className="space-y-5">
          <h3 className="text-xl font-bold text-[var(--msdee-primary)]">
            MSDEE Healthcare
          </h3>

          <p className="text-sm leading-relaxed">
            MSDEE Healthcare Services Pvt. Ltd. delivers secure, compliant,
            and scalable healthcare outsourcing solutions to organizations
            worldwide.
          </p>

          <p className="text-xs text-slate-400">
            HIPAA-aligned • Quality-driven • Globally connected
          </p>
        </div>

        {/* ================= COMPANY LINKS ================= */}
        <div>
          <h4 className="font-semibold mb-5 text-white tracking-wide">
            Company
          </h4>

          <ul className="space-y-3 text-sm">
            {[
              { label: "About Us", href: "/about" },
              { label: "Services", href: "/services" },
              { label: "Why MSDEE", href: "/why-us" },
              { label: "Contact", href: "/contact" },
            ].map((item, i) => (
              <li key={i}>
                <a
                  href={item.href}
                  className="hover:text-white transition"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* ================= SERVICES ================= */}
        <div>
          <h4 className="font-semibold mb-5 text-white tracking-wide">
            Healthcare Services
          </h4>

          <ul className="space-y-3 text-sm">
            <li>Risk Adjustment & HCC Coding</li>
            <li>Medical Coding (ICD-10, CPT, HCPCS)</li>
            <li>HEDIS Abstraction</li>
            <li>RADV & Quality Audits</li>
            <li>Revenue Cycle Management</li>
          </ul>
        </div>

        {/* ================= CONTACT ================= */}
        <div className="space-y-5">
          <h4 className="font-semibold text-white tracking-wide">
            Get in Touch
          </h4>

          <div className="space-y-2 text-sm">
            <p>
              📧{" "}
              <a
                href="mailto:info@msdeehealthcare.com"
                className="hover:text-white transition"
              >
                info@msdeehealthcare.com
              </a>
            </p>

            <p>
              ☎ <span className="text-white">
                +1 210 452 8253 | +1 726 218 2668
              </span>
            </p>
          </div>

          <a
            href="/contact"
            className="inline-block bg-[var(--msdee-primary)]
                       text-white px-6 py-3 rounded-xl
                       text-sm font-semibold
                       hover:opacity-90 hover:shadow-lg transition"
          >
            Request Consultation
          </a>
        </div>
      </div>

      {/* ================= BOTTOM BAR ================= */}
      <div className="mt-16 pt-6 border-t border-white/10 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} MSDEE Healthcare Services Pvt. Ltd.
        <span className="block mt-1">
          All rights reserved.
        </span>
      </div>
    </footer>
  );
}
