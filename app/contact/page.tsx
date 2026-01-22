export default function ContactPage() {
  return (
    <section className="bg-gradient-to-b from-[#0f172a] via-[#1e293b] to-[#0f172a]
                        text-slate-200 pt-28 md:pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-5 md:px-6 space-y-28">

        {/* ================= HEADER ================= */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">
            Get in <span className="text-[var(--msdee-primary)]">Touch</span>
          </h1>
          <p className="text-lg text-slate-300">
            Let’s discuss how MSDEE Healthcare can support your healthcare
            operations, reduce administrative burden, and improve outcomes.
          </p>
        </div>

        {/* ================= CONTENT ================= */}
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* ================= LEFT INFO ================= */}
          <div className="space-y-12">

            <div className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-extrabold text-white">
                Start a <span className="text-[var(--msdee-primary)]">Conversation</span>
              </h2>

              <p className="text-slate-300 leading-relaxed">
                Whether you are a hospital, clinic, medical billing company, or
                healthcare organization, our team is ready to understand your
                requirements and recommend the right support model.
              </p>

              <p className="text-slate-300 leading-relaxed">
                Our specialists typically respond within one business day, and
                all inquiries are handled with strict confidentiality.
              </p>
            </div>

            {/* Trust Points */}
            <div className="space-y-3 text-sm md:text-base text-slate-300">
              <p>✓ HIPAA-aligned & secure communication</p>
              <p>✓ Experienced healthcare support professionals</p>
              <p>✓ No obligation consultation</p>
            </div>

            {/* Contact Info */}
            <div className="bg-[#111827] border border-white/10
                            rounded-3xl p-8 space-y-4">
              <h3 className="font-semibold text-lg text-[var(--msdee-primary)]">
                Contact Information
              </h3>

              <p className="text-slate-300">
                📧 Email:
                <span className="font-medium text-white">
                  {" "}info@msdeehealthcare.com
                </span>
              </p>

              <p className="text-slate-300">
                ☎ Phone:
                <span className="font-medium text-white">
                  {" "}+1 210 452 8253 | +1 726 218 2668
                </span>
              </p>
            </div>
          </div>

          {/* ================= FORM ================= */}
          <div className="bg-[#111827] border border-white/10
                          rounded-3xl p-8 md:p-10">
            <form className="space-y-6">

              <div className="grid md:grid-cols-2 gap-6">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full bg-[#0f172a] border border-white/10
                             rounded-lg px-4 py-3 text-slate-200
                             placeholder-slate-400
                             focus:outline-none focus:border-[var(--msdee-primary)]
                             transition"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full bg-[#0f172a] border border-white/10
                             rounded-lg px-4 py-3 text-slate-200
                             placeholder-slate-400
                             focus:outline-none focus:border-[var(--msdee-primary)]
                             transition"
                />
              </div>

              <input
                type="text"
                placeholder="Company / Organization"
                className="w-full bg-[#0f172a] border border-white/10
                           rounded-lg px-4 py-3 text-slate-200
                           placeholder-slate-400
                           focus:outline-none focus:border-[var(--msdee-primary)]
                           transition"
              />

              <textarea
                rows={5}
                placeholder="How can we help you?"
                className="w-full bg-[#0f172a] border border-white/10
                           rounded-lg px-4 py-3 text-slate-200
                           placeholder-slate-400
                           focus:outline-none focus:border-[var(--msdee-primary)]
                           transition"
              />

              <button
                type="submit"
                className="w-full bg-[var(--msdee-primary)] text-white
                           py-4 rounded-xl font-semibold
                           hover:opacity-90 transition"
              >
                Submit Inquiry
              </button>

              <p className="text-xs text-center text-slate-400">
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
