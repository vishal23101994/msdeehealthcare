export default function ContactPage() {
  return (
    <section className="bg-[var(--page-bg)] text-[var(--page-text)] pt-28 md:pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-5 md:px-6 space-y-24">

        {/* ================= HEADER ================= */}
        <div className="text-center max-w-4xl mx-auto space-y-4">
          <h1 className="text-3xl md:text-5xl font-extrabold">
            Get in <span className="text-[var(--msdee-primary)]">Touch</span>
          </h1>
          <p className="text-base md:text-lg text-[var(--muted-text)] italic">
            "Let’s discuss how MSDEE Healthcare can support your healthcare
            operations, reduce administrative burden, and improve outcomes."
          </p>
        </div>

        {/* ================= CONTENT ================= */}
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* ================= LEFT INFO ================= */}
          <div className="space-y-10">
            <div className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-extrabold">
                Start a <span className="text-[var(--msdee-primary)]">Conversation</span>
              </h2>

              <p className="text-[var(--muted-text)] leading-relaxed">
                Whether you’re a hospital, clinic, medical billing company, or
                healthcare organization, our team is ready to understand your
                requirements and recommend the right support model.
              </p>

              <p className="text-[var(--muted-text)] leading-relaxed">
                Our specialists typically respond within one business day and
                all inquiries are handled with strict confidentiality.
              </p>
            </div>

            {/* Trust Points */}
            <div className="space-y-3 text-sm md:text-base">
              <p>✓ HIPAA-aligned & secure communication</p>
              <p>✓ Experienced healthcare support professionals</p>
              <p>✓ No obligation consultation</p>
            </div>

            {/* Contact Info */}
            <div className="bg-white border border-[var(--card-border)] rounded-3xl p-8 space-y-4">
              <h3 className="font-semibold text-lg text-[var(--msdee-primary)]">
                Contact Information
              </h3>

              <p className="text-[var(--muted-text)]">
                📧 Email: <span className="font-medium">info@msdeehealthcare.com</span>
              </p>
              <p className="text-[var(--muted-text)]">
                ☎ Phone: <span className="font-medium">+91-XXXXXXXXXX</span>
              </p>
              <p className="text-[var(--muted-text)]">
                🕒 Business Hours: Mon – Fri, 9:00 AM – 6:00 PM IST
              </p>
            </div>
          </div>

          {/* ================= FORM ================= */}
          <div className="bg-white border border-[var(--card-border)] rounded-3xl p-8 md:p-10">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-[var(--msdee-primary)]"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-[var(--msdee-primary)]"
                />
              </div>

              <input
                type="text"
                placeholder="Company / Organization"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-[var(--msdee-primary)]"
              />

              <textarea
                rows={5}
                placeholder="How can we help you?"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-[var(--msdee-primary)]"
              />

              <button
                type="submit"
                className="w-full bg-[var(--msdee-primary)] text-white py-4 rounded-xl font-semibold hover:opacity-90 transition"
              >
                Submit Inquiry
              </button>

              <p className="text-xs text-center text-[var(--muted-text)]">
                By submitting this form, you agree to be contacted by MSDEE
                Healthcare regarding your inquiry.
              </p>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
