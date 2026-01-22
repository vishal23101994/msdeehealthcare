export default function AboutPage() {
  return (
    <section className="bg-gradient-to-b from-[#0f172a] via-[#1e293b] to-[#0f172a] text-slate-200 pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 space-y-32">

        {/* ================= HEADER ================= */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">
            About <span className="text-[var(--msdee-primary)]">MSDEE Healthcare</span>
          </h1>
          <p className="text-lg text-slate-300">
            A HIPAA-compliant healthcare services organization focused on
            risk adjustment coding excellence and operational quality.
          </p>
        </div>

        {/* ================= COMPANY OVERVIEW ================= */}
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          {/* TEXT */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-3xl font-extrabold text-[var(--msdee-primary)]">
              Company Overview
            </h2>
            <div className="w-20 h-1 bg-[var(--msdee-primary)]/40 rounded-full" />

            <p className="text-slate-300 leading-relaxed">
              For over 2+ years, MSDEE Healthcare has been a HIPAA-compliant
              organization specializing in revenue cycle management services
              for healthcare providers across the United States.
            </p>

            <p className="text-slate-300 leading-relaxed">
              We deliver superior risk adjustment coding and end-to-end RCM
              solutions that enable our clients to achieve financial goals
              while maintaining strict regulatory compliance.
            </p>

            <p className="text-slate-300 leading-relaxed">
              Our delivery model combines certified talent, structured quality
              governance, and scalable engagement frameworks built for
              evolving healthcare ecosystems.
            </p>
          </div>

          {/* IMAGE */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl shadow-xl group">
              <img
                src="/1.png"
                alt="Healthcare operations team"
                className="h-[260px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </div>
        </div>

        {/* ================= WHO WE ARE ================= */}
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          {/* IMAGE */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="overflow-hidden rounded-3xl shadow-xl group">
              <img
                src="/2.png"
                alt="Risk adjustment coding team"
                className="h-[260px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </div>

          {/* TEXT */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            <h2 className="text-3xl font-extrabold text-[var(--msdee-primary)]">
              Who We Are
            </h2>
            <div className="w-20 h-1 bg-[var(--msdee-primary)]/40 rounded-full" />

            <p className="text-slate-300 leading-relaxed">
              MSDEE Healthcare is a HIPAA-compliant organization delivering
              high-quality risk adjustment coding and end-to-end revenue
              cycle management services.
            </p>

            <p className="text-slate-300 leading-relaxed">
              Our teams include certified coders, auditors, and quality
              analysts who operate with a relentless focus on accuracy,
              documentation integrity, and audit readiness.
            </p>

            <p className="text-slate-300 leading-relaxed">
              We function as a seamless extension of our clients’ operations,
              aligning closely with project scope, timelines, and
              performance benchmarks.
            </p>
          </div>
        </div>

        {/* ================= WHY MSDEE ================= */}
        <div>
          <h2 className="text-3xl font-extrabold text-center mb-16 text-white">
            Why <span className="text-[var(--msdee-primary)]">MSDEE Healthcare</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              "Industry-leading quality standards of 97%+",
              "Flexible shift coverage and rapid scaling",
              "Flexible pricing and engagement models",
              "Certified and experienced coding teams",
              "Audit as a Service capability",
              "Center of Excellence for Risk Adjustment Coding",
            ].map((item, i) => (
              <div
                key={i}
                className="bg-[#111827] border border-white/10 rounded-3xl p-8
                           hover:-translate-y-1 hover:bg-[#1f2937] transition-all duration-300"
              >
                <p className="text-slate-300 leading-relaxed font-medium">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ================= VALUE DELIVERY ================= */}
        <div>
          <h2 className="text-3xl font-extrabold text-center mb-16 text-white">
            How We <span className="text-[var(--msdee-primary)]">Deliver Value</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            {[
              {
                title: "Quality-Driven Delivery",
                desc:
                  "97%+ quality benchmarks supported by structured audits, feedback loops, and continuous improvement programs.",
              },
              {
                title: "Compliance First",
                desc:
                  "HIPAA-aligned processes embedded into every workflow ensuring confidentiality and audit readiness.",
              },
              {
                title: "Scalable Engagement Models",
                desc:
                  "Flexible staffing, shift coverage, and pricing aligned with evolving client volumes.",
              },
              {
                title: "Certified Expertise",
                desc:
                  "Experienced and certified teams delivering accurate, compliant, and consistent outcomes.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-[#111827] border border-white/10 rounded-3xl p-8
                           hover:-translate-y-2 hover:bg-[#1f2937]
                           transition-all duration-300"
              >
                <div className="w-11 h-11 mb-5 rounded-full bg-[var(--msdee-primary)]/20
                                flex items-center justify-center text-[var(--msdee-primary)]
                                font-bold">
                  {i + 1}
                </div>

                <h3 className="font-semibold text-lg mb-3 text-white">
                  {item.title}
                </h3>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
