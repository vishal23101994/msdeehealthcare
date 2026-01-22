export default function ServicesPage() {
  const services = [
    {
      title: "Chart Review Project (HCC Coding)",
      intro:
        "Comprehensive risk adjustment coding services focused on accurate diagnosis capture and regulatory compliance.",
      overview: [
        "End-to-end HCC coding services",
        "ICD-10-CM & CMS guideline alignment",
        "Certified and experienced medical coders",
      ],
      approach: [
        "Project-specific guideline training",
        "Dedicated CPC / CRC coders per scope",
        "Multi-layer quality audit framework",
      ],
      outcomes: [
        "Improved RAF accuracy",
        "Audit-ready documentation",
        "Reduced compliance risk",
        "Scalable chart throughput",
      ],
    },
    {
      title: "HEDIS Abstraction",
      intro:
        "Structured abstraction services supporting quality measurement and regulatory reporting.",
      overview: [
        "Comprehensive HEDIS data abstraction",
        "Support for quality reporting programs",
        "Measure-specific expertise",
      ],
      approach: [
        "Standardized abstraction workflows",
        "Quality validation before submission",
        "Regulatory timeline adherence",
      ],
      outcomes: [
        "Improved quality scores",
        "Accurate reporting outputs",
        "Reduced rework",
      ],
    },
    {
      title: "Risk Adjustment Data Validation (RADV) Audit",
      intro:
        "Audit services focused on validating risk adjustment data accuracy and documentation integrity.",
      overview: [
        "Independent RADV audit services",
        "Documentation accuracy validation",
        "Compliance gap identification",
      ],
      approach: [
        "Pre & post RADV audits",
        "Root-cause analysis",
        "Corrective action guidance",
      ],
      outcomes: [
        "Reduced audit exposure",
        "Improved documentation quality",
        "Stronger compliance posture",
      ],
    },
    {
      title: "Audit as a Service",
      intro:
        "Independent audit services designed to support continuous quality improvement.",
      overview: [
        "Ongoing quality audits",
        "Independent audit governance",
        "Operational transparency",
      ],
      approach: [
        "Defined audit sampling strategy",
        "Multi-layer QA framework",
        "Actionable audit feedback",
      ],
      outcomes: [
        "Consistent quality improvement",
        "Clear performance metrics",
        "Operational confidence",
      ],
    },
  ];

  return (
    <section className="bg-gradient-to-b from-[#111827] via-[#1f2937] to-[#111827] text-slate-200 pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6 space-y-28">

        {/* HEADER */}
        <div className="text-center space-y-6 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">
            Our <span className="text-[var(--msdee-primary)]">Services</span>
          </h1>
          <p className="text-lg text-slate-300">
            Specialized healthcare services focused on accuracy, compliance,
            and measurable outcomes.
          </p>
        </div>

        {/* SERVICES */}
        <div className="space-y-28">
          {services.map((service, i) => (
            <div
              key={i}
              className="bg-[#1f2937] border border-white/10 rounded-3xl p-12 space-y-14"
            >
              {/* TITLE */}
              <div className="text-center max-w-3xl mx-auto space-y-3">
                <h2 className="text-2xl md:text-3xl font-extrabold text-[var(--msdee-primary)]">
                  {service.title}
                </h2>
                <p className="text-slate-300">
                  {service.intro}
                </p>
              </div>

              {/* THREE COLUMN LAYOUT */}
              <div className="grid md:grid-cols-3 gap-10">

                {/* OVERVIEW */}
                <div className="space-y-4">
                  <h3 className="text-center font-semibold text-lg text-white">
                    Overview
                  </h3>
                  <div className="bg-[#111827] border border-white/10
                                  rounded-2xl p-6 hover:bg-[#273449] transition">
                    <ul className="space-y-2 text-sm text-slate-300">
                      {service.overview.map((item, idx) => (
                        <li key={idx}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* APPROACH */}
                <div className="space-y-4">
                  <h3 className="text-center font-semibold text-lg text-white">
                    Our Approach
                  </h3>
                  <div className="bg-[#111827] border border-white/10
                                  rounded-2xl p-6 hover:-translate-y-1 hover:bg-[#273449]
                                  transition-all duration-300">
                    <ul className="space-y-2 text-sm text-slate-300">
                      {service.approach.map((item, idx) => (
                        <li key={idx}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* OUTCOMES */}
                <div className="space-y-4">
                  <h3 className="text-center font-semibold text-lg text-white">
                    Key Outcomes
                  </h3>
                  <div className="bg-[var(--msdee-primary)]/10 border border-white/10
                                  rounded-2xl p-6 hover:-translate-y-1 hover:bg-[var(--msdee-primary)]/20
                                  transition-all duration-300">
                    <ul className="space-y-2 text-sm font-medium text-[var(--msdee-primary)]">
                      {service.outcomes.map((item, idx) => (
                        <li key={idx}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center pt-12 space-y-4">
          <h3 className="text-2xl font-extrabold text-white">
            Looking for a Reliable Healthcare Partner?
          </h3>
          <a
            href="/contact"
            className="inline-block bg-[var(--msdee-primary)] text-white
                       px-10 py-4 rounded-xl font-semibold
                       hover:opacity-90 transition"
          >
            Consult Our Team
          </a>
        </div>

      </div>
    </section>
  );
}
