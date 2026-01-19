export default function ServicesPage() {
  const services = [
    {
      title: "Medical Billing & Revenue Cycle Management (RCM)",
      image: "/services/1.png",
      desc:
        "We manage the complete revenue cycle for healthcare organizations, ensuring accurate billing, faster reimbursements, and reduced revenue leakage.",
      points: [
        "Charge entry and claims submission",
        "Payment posting and AR follow-ups",
        "Denial management and appeals",
        "Improved cash flow and financial visibility",
      ],
    },
    {
      title: "Medical Coding",
      image: "/services/2.png",
      desc:
        "Our certified coding professionals ensure precise and compliant coding across specialties, helping providers minimize denials and audit risks.",
      points: [
        "ICD-10, CPT, and HCPCS coding",
        "Specialty-specific expertise",
        "Audit-ready coding practices",
        "Improved claim acceptance rates",
      ],
    },
    {
      title: "Healthcare Data Management",
      image: "/services/3.png",
      desc:
        "We provide secure and accurate healthcare data management services that support operational efficiency and regulatory compliance.",
      points: [
        "Medical data entry and validation",
        "Indexing and document management",
        "Confidential data handling",
        "HIPAA-aligned workflows",
      ],
    },
    {
      title: "Insurance Eligibility & Verification",
      image: "/services/4.png",
      desc:
        "Our eligibility verification services help reduce claim rejections and improve patient experience by ensuring coverage accuracy upfront.",
      points: [
        "Eligibility and benefits verification",
        "Pre-authorization support",
        "Reduced front-end errors",
        "Improved patient satisfaction",
      ],
    },
    {
      title: "Claims Processing & Denial Management",
      image: "/services/5.png",
      desc:
        "We proactively manage claims and denials to recover lost revenue and improve reimbursement timelines.",
      points: [
        "Claims scrubbing and submission",
        "Root-cause denial analysis",
        "Appeals and payer follow-ups",
        "Revenue recovery optimization",
      ],
    },
    {
      title: "Patient Support & Customer Engagement",
      image: "/services/6.png",
      desc:
        "Our healthcare-trained support teams assist patients with administrative interactions, improving engagement and satisfaction.",
      points: [
        "Appointment scheduling",
        "Billing inquiries and resolution",
        "Patient follow-ups",
        "Empathetic and professional support",
      ],
    },
  ];

  return (
    <section className="bg-[var(--page-bg)] text-[var(--page-text)] pt-28 md:pt-32 pb-20 md:pb-24">
      <div className="max-w-7xl mx-auto px-5 md:px-6 space-y-28">

        {/* ================= HEADER ================= */}
        <div className="text-center max-w-4xl mx-auto space-y-4">
          <h1 className="text-3xl md:text-5xl font-extrabold">
            Our <span className="text-[var(--msdee-primary)]">Services</span>
          </h1>
          <p className="text-base md:text-lg text-[var(--muted-text)] italic">
            "End-to-end healthcare outsourcing solutions designed to reduce
            operational burden, ensure compliance, and improve patient and
            financial outcomes."
          </p>
        </div>

        {/* ================= SERVICES LIST ================= */}
        <div className="space-y-24">
          {services.map((service, index) => (
            <div
              key={index}
              className={`grid lg:grid-cols-2 gap-16 items-center ${
                index % 2 !== 0 ? "lg:grid-flow-col-dense" : ""
              }`}
            >
              {/* IMAGE */}
              <img
                src={service.image}
                alt={service.title}
                className={`rounded-3xl shadow-xl hover:scale-[1.02] transition duration-300 ${
                  index % 2 !== 0 ? "lg:col-start-2" : ""
                }`}
              />

              {/* TEXT */}
              <div className="space-y-6">
                <h3 className="text-2xl md:text-3xl font-extrabold text-[var(--msdee-primary)]">
                  {service.title}
                </h3>

                <p className="text-[var(--muted-text)] leading-relaxed text-base md:text-lg">
                  {service.desc}
                </p>

                <ul className="space-y-3 text-sm md:text-base">
                  {service.points.map((point, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="text-[var(--msdee-primary)] font-bold">✓</span>
                      <span className="text-[var(--muted-text)]">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* ================= CTA ================= */}
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <h3 className="text-2xl md:text-3xl font-extrabold">
            Ready to <span className="text-[var(--msdee-primary)]">Transform</span> Your Healthcare Operations?
          </h3>
          <p className="text-[var(--muted-text)]">
            Partner with MSDEE Healthcare to streamline operations, improve
            compliance, and deliver better patient experiences.
          </p>
          <button className="bg-[var(--msdee-primary)] text-white px-10 py-4 rounded-xl font-semibold hover:opacity-90 transition">
            Talk to Our Experts
          </button>
        </div>

      </div>
    </section>
  );
}
