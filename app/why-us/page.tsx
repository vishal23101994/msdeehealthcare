export default function WhyUsPage() {
  const strengths = [
    {
      title: "Healthcare Domain Expertise",
      desc:
        "Our teams possess deep expertise across clinical operations, medical billing, coding, insurance workflows, and patient engagement, allowing us to deliver services aligned with real-world healthcare needs.",
    },
    {
      title: "HIPAA-Compliant & Secure Operations",
      desc:
        "Security, confidentiality, and compliance are embedded into every process through HIPAA-aligned workflows, access controls, and continuous monitoring.",
    },
    {
      title: "Scalable Global Delivery Model",
      desc:
        "We offer flexible engagement models that scale seamlessly with client needs while maintaining consistent service quality and turnaround times.",
    },
    {
      title: "Quality & Accuracy Driven",
      desc:
        "Our multi-layer quality assurance framework ensures accuracy, compliance, and continuous improvement across all service lines.",
    },
    {
      title: "Technology-Enabled Processes",
      desc:
        "We leverage modern healthcare technologies and analytics to streamline workflows, improve efficiency, and enhance operational visibility.",
    },
    {
      title: "Transparent & Measurable Results",
      desc:
        "Clear SLAs, KPIs, and performance dashboards ensure complete transparency and measurable outcomes for our clients.",
    },
  ];

  return (
    <section className="bg-[var(--page-bg)] text-[var(--page-text)] pt-28 md:pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-5 md:px-6 space-y-28">

        {/* ================= HEADER ================= */}
        <div className="text-center max-w-4xl mx-auto space-y-4">
          <h1 className="text-3xl md:text-5xl font-extrabold">
            Why Choose <span className="text-[var(--msdee-primary)]">MSDEE Healthcare</span>
          </h1>
          <p className="text-base md:text-lg text-[var(--muted-text)] italic">
            "We combine healthcare expertise, compliance-driven operations, and
            scalable delivery models to help healthcare organizations operate
            more efficiently and confidently."
          </p>
        </div>

        {/* ================= SECTION 1 ================= */}
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-extrabold">
              Built for <span className="text-[var(--msdee-primary)]">Healthcare Complexity</span>
            </h2>

            <p className="text-[var(--muted-text)] leading-relaxed">
              Healthcare operations are complex, regulated, and constantly evolving.
              MSDEE Healthcare is purpose-built to navigate these challenges through
              specialized domain knowledge and disciplined execution.
            </p>

            <p className="text-[var(--muted-text)] leading-relaxed">
              Our teams understand payer requirements, compliance risks, and
              operational bottlenecks, enabling us to deliver solutions that
              are both effective and sustainable.
            </p>

            <ul className="space-y-2 text-sm md:text-base">
              <li>✓ Deep clinical & administrative expertise</li>
              <li>✓ Real-world healthcare workflow understanding</li>
              <li>✓ Outcome-focused service delivery</li>
            </ul>
          </div>

          <img
            src="/why-us/1.png"
            alt="Healthcare domain expertise"
            className="w-full h-[260px] md:h-[360px] lg:h-[420px] rounded-3xl shadow-xl object-cover"
          />
        </div>

        {/* ================= KEY DIFFERENTIATORS ================= */}
        <div>
          <h2 className="text-3xl font-extrabold text-center mb-14">
            Our <span className="text-[var(--msdee-primary)]">Key Differentiators</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {strengths.map((item, index) => (
              <div
                key={index}
                className="bg-white border border-[var(--card-border)] rounded-3xl p-8 hover:-translate-y-1 hover:shadow-xl transition duration-300"
              >
                <h3 className="text-lg font-semibold text-[var(--msdee-primary)] mb-3">
                  {item.title}
                </h3>
                <p className="text-[var(--muted-text)] leading-relaxed text-sm md:text-base">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ================= SECTION 2 ================= */}
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <img
            src="/why-us/2.png"
            alt="Compliance and quality assurance"
            className="w-full h-[260px] md:h-[360px] lg:h-[420px] rounded-3xl shadow-xl object-cover"
          />

          <div className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-extrabold">
              Compliance & <span className="text-[var(--msdee-primary)]">Quality at the Core</span>
            </h2>

            <p className="text-[var(--muted-text)] leading-relaxed">
              Compliance is not an add-on at MSDEE Healthcare — it is embedded
              into our operational DNA. From HIPAA-aligned workflows to robust
              quality audits, every process is designed to minimize risk.
            </p>

            <p className="text-[var(--muted-text)] leading-relaxed">
              Our structured QA framework ensures consistent accuracy,
              regulatory adherence, and continuous performance improvement.
            </p>

            <ul className="space-y-2 text-sm md:text-base">
              <li>✓ HIPAA-aligned operational controls</li>
              <li>✓ Multi-layer quality assurance checks</li>
              <li>✓ Continuous monitoring & reporting</li>
            </ul>
          </div>
        </div>

        {/* ================= SECTION 3 ================= */}
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-extrabold">
              Scalable <span className="text-[var(--msdee-primary)]">Global Delivery</span>
            </h2>

            <p className="text-[var(--muted-text)] leading-relaxed">
              Our global delivery model allows healthcare organizations to
              scale operations quickly while maintaining service consistency
              and cost efficiency.
            </p>

            <p className="text-[var(--muted-text)] leading-relaxed">
              Whether supporting a single practice or a multi-location healthcare
              network, we adapt seamlessly to evolving requirements.
            </p>

            <ul className="space-y-2 text-sm md:text-base">
              <li>✓ 24/7 operational support capability</li>
              <li>✓ Flexible engagement models</li>
              <li>✓ Consistent quality across geographies</li>
            </ul>
          </div>

          <img
            src="/why-us/3.png"
            alt="Global healthcare delivery"
            className="w-full h-[260px] md:h-[360px] lg:h-[420px] rounded-3xl shadow-xl object-cover"
          />
        </div>

        {/* ================= CTA ================= */}
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <h3 className="text-2xl md:text-3xl font-extrabold">
            Partner with a <span className="text-[var(--msdee-primary)]">Healthcare-Focused</span> Team
          </h3>
          <p className="text-[var(--muted-text)]">
            Choose MSDEE Healthcare to reduce operational burden, ensure compliance,
            and achieve measurable improvements across your healthcare operations.
          </p>
          <button className="bg-[var(--msdee-primary)] text-white px-10 py-4 rounded-xl font-semibold hover:opacity-90 transition">
            Speak with Our Team
          </button>
        </div>

      </div>
    </section>
  );
}
