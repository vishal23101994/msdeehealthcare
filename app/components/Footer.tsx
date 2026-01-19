export default function Footer() {
  return (
    <footer className="bg-[#0b1028] text-white/70 pt-16 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 grid gap-12 md:grid-cols-4">

        {/* ================= BRAND ================= */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-[var(--msdee-primary)]">
            MSDEE Healthcare
          </h3>
          <p className="text-sm leading-relaxed">
            MSDEE Healthcare Services Pvt. Ltd. delivers secure, compliant,
            and scalable healthcare outsourcing solutions to organizations
            worldwide.
          </p>
          <p className="text-xs text-white/50">
            HIPAA-aligned • Quality-driven • Globally connected
          </p>
        </div>

        {/* ================= QUICK LINKS ================= */}
        <div>
          <h4 className="font-semibold mb-4 text-white">Company</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="/about" className="hover:text-white transition">
                About Us
              </a>
            </li>
            <li>
              <a href="/services" className="hover:text-white transition">
                Services
              </a>
            </li>
            <li>
              <a href="/why-us" className="hover:text-white transition">
                Why MSDEE
              </a>
            </li>
            <li>
              <a href="/contact" className="hover:text-white transition">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* ================= SERVICES ================= */}
        <div>
          <h4 className="font-semibold mb-4 text-white">Healthcare Services</h4>
          <ul className="space-y-2 text-sm">
            <li>Medical Billing & RCM</li>
            <li>Medical Coding (ICD-10, CPT, HCPCS)</li>
            <li>Healthcare Data Management</li>
            <li>Patient Support & Engagement</li>
            <li>Claims Processing & AR Follow-ups</li>
          </ul>
        </div>

        {/* ================= CONTACT ================= */}
        <div>
          <h4 className="font-semibold mb-4 text-white">Get in Touch</h4>
          <p className="text-sm leading-relaxed">
            Email:{" "}
            <a
              href="mailto:info@msdeehealthcare.com"
              className="hover:text-white transition"
            >
              info@msdeehealthcare.com
            </a>
            <br />
            Phone: +91-XXXXXXXXXX
          </p>

          <div className="mt-4">
            <a
              href="/contact"
              className="inline-block bg-[var(--msdee-primary)] text-white px-5 py-2 rounded-lg text-sm font-semibold hover:opacity-90 transition"
            >
              Request Consultation
            </a>
          </div>
        </div>
      </div>

      {/* ================= BOTTOM BAR ================= */}
      <div className="mt-14 pt-6 border-t border-white/10 text-center text-xs text-white/40">
        © {new Date().getFullYear()} MSDEE Healthcare Services Pvt. Ltd.
        <span className="block mt-1">
          All rights reserved.
        </span>
      </div>
    </footer>
  );
}
