export default function WhyUsPage() {
  /* ================= ONBOARDING DATA (TYPED FIX) ================= */
  const onboardingSteps: [string, string[]][] = [
    ["Intent", ["Project Brief", "LOI", "SLAs", "Contracts"]],
    ["Transition", ["Project Plan", "Infrastructure", "Team Setup"]],
    ["Pilot", ["Shadow Execution", "Test Plans", "QA Validation"]],
    ["Execution", ["Go Live", "Ongoing QA", "Reporting"]],
  ];

  return (
    <section className="bg-gradient-to-b from-[#0e1a2f] to-[#0b1028] text-slate-200 pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6 space-y-32">

        {/* ================= HEADER ================= */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">
            Why <span className="text-[var(--msdee-primary)]">MSDEE Healthcare</span>
          </h1>
          <p className="text-lg text-slate-300">
            A healthcare-focused delivery partner built on quality, compliance,
            and operational excellence.
          </p>
        </div>

        {/* ================= WHO WE ARE ================= */}
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          <div className="space-y-6">
            <h2 className="text-3xl font-extrabold text-[var(--msdee-primary)]">
              Who We Are
            </h2>
            <p className="leading-relaxed text-slate-300">
              MSDEE Healthcare is a HIPAA-compliant organization specializing in
              risk adjustment coding and end-to-end revenue cycle management
              services for healthcare providers across the USA.
            </p>
            <p className="leading-relaxed text-slate-300">
              With a strong focus on quality, scalability, and compliance, we
              support healthcare organizations in meeting financial and
              regulatory objectives with confidence.
            </p>
          </div>

          {/* WHY US POINTS */}
          <div className="grid sm:grid-cols-2 gap-6">
            {[
              "97%+ Quality Accuracy",
              "Flexible Scaling & Shifts",
              "Audit as a Service",
              "Certified Coding Teams",
              "Flexible Pricing Models",
              "Risk Adjustment COE",
            ].map((item, i) => (
              <div
                key={i}
                className="bg-[#121e35] border border-white/10
                           rounded-2xl p-6 text-sm font-medium
                           hover:bg-[#162445] transition"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* ================= VALUES ================= */}
        <div className="bg-[#121e35] rounded-3xl p-16 border border-white/10">
          <h2 className="text-3xl font-extrabold text-center mb-12 text-white">
            Our <span className="text-[var(--msdee-primary)]">Values</span>
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6 text-center">
            {[
              "Teamwork",
              "Integrity",
              "Compliance",
              "Accountability",
              "Quality",
              "Innovation",
              "Efficiency",
              "Diversity",
              "Commitment",
              "Excellence",
            ].map((value, i) => (
              <div
                key={i}
                className="bg-[#0e1a2f] rounded-xl py-4
                           text-sm font-semibold text-slate-200"
              >
                {value}
              </div>
            ))}
          </div>
        </div>

        {/* ================= ONBOARDING PROCESS ================= */}
        <div>
          <h2 className="text-3xl font-extrabold text-center mb-16 text-white">
            Client <span className="text-[var(--msdee-primary)]">Onboarding Process</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {onboardingSteps.map((step, i) => (
              <div
                key={i}
                className="bg-[#121e35] border border-white/10
                           rounded-3xl p-8 hover:bg-[#162445] transition"
              >
                <h3 className="text-xl font-bold text-[var(--msdee-primary)] mb-4">
                  {step[0]}
                </h3>
                <ul className="text-sm text-slate-300 space-y-2">
                  {step[1].map((s, j) => (
                    <li key={j}>• {s}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* ================= QUALITY FLOW ================= */}
        <div className="bg-[#0e1a2f] rounded-3xl p-16 border border-white/10">
          <h2 className="text-3xl font-extrabold text-center mb-14 text-white">
            Quality <span className="text-[var(--msdee-primary)]">Management Flow</span>
          </h2>

          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              "Coding / Review",
              "Quality Audit",
              "Feedback & Correction",
              "Continuous Improvement",
            ].map((item, i) => (
              <div
                key={i}
                className="bg-[#121e35] rounded-2xl p-6
                           border border-white/10
                           hover:bg-[#162445] transition"
              >
                <p className="font-semibold text-sm text-slate-200">{item}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ================= AUDIT TYPES ================= */}
        <div>
          <h2 className="text-3xl font-extrabold text-center mb-14 text-white">
            Quality <span className="text-[var(--msdee-primary)]">Audit Models</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
            {[
              {
                title: "100% Quality Audit",
                desc:
                  "All charts reviewed during onboarding and new account phases to ensure complete compliance.",
              },
              {
                title: "Reduced Sampling Audit",
                desc:
                  "Risk-based sampling applied after stabilization to improve efficiency while maintaining quality.",
              },
            ].map((audit, i) => (
              <div
                key={i}
                className="bg-[#121e35] border border-white/10
                           rounded-3xl p-10 hover:bg-[#162445] transition"
              >
                <h3 className="text-xl font-extrabold text-[var(--msdee-primary)] mb-4">
                  {audit.title}
                </h3>
                <p className="text-slate-300 leading-relaxed">
                  {audit.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ================= CERTIFICATIONS ================= */}
        <div className="text-center">
          <h2 className="text-3xl font-extrabold mb-12 text-white">
            <span className="text-[var(--msdee-primary)]">Certifications</span>
          </h2>

          <div className="flex flex-wrap justify-center items-center gap-16">
            {[
              "/certifications/hipaa.png",
              "/certifications/iso-27001.png",
              "/certifications/soc2.png",
            ].map((src, i) => (
              <img
                key={i}
                src={src}
                alt="Certification"
                className="h-28 md:h-36 object-contain opacity-90 hover:opacity-100 transition"
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
