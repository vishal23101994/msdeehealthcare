export default function AboutPage() {
  return (
    <section className="bg-[var(--page-bg)] text-[var(--page-text)] pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 space-y-28">

        {/* ================= HEADER ================= */}
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            About <span className="text-[var(--msdee-primary)]">MSDEE Healthcare</span>
          </h1>
          <p className="text-[var(--muted-text)] text-lg italic">
            "A trusted healthcare outsourcing partner delivering secure,
            compliant, and scalable support services to healthcare organizations worldwide."
          </p>
        </div>

        {/* ================= INTRO (TEXT + IMAGE) ================= */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <p className="text-lg">
              MSDEE Healthcare Services Pvt. Ltd. specializes in delivering
              end-to-end healthcare support services that enable providers to
              streamline operations, improve accuracy, and enhance patient outcomes.
            </p>

            <p className="text-[var(--muted-text)]">
              Inspired by global outsourcing best practices, we function as an
              extension of our clients’ teams, managing complex administrative
              and operational workflows with precision and accountability.
            </p>

            <p className="text-[var(--muted-text)]">
              Our delivery model integrates healthcare domain expertise,
              HIPAA-aligned processes, and scalable engagement frameworks to
              consistently deliver measurable value.
            </p>

            {/* Capability pills */}
            <div className="flex flex-wrap gap-3 pt-2">
              {["HIPAA-Compliant", "24/7 Operations", "Healthcare Domain Experts", "Scalable Delivery"].map((tag, i) => (
                <span
                  key={i}
                  className="px-4 py-2 rounded-full bg-white border text-sm font-medium hover:shadow transition"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <img
            src="/1.png"
            alt="Healthcare outsourcing team"
            className="rounded-3xl shadow-xl hover:scale-[1.02] transition duration-300"
          />
        </div>

        {/* ================= MISSION & VISION ================= */}
        {/* ================= MISSION & VISION (IMAGE + TEXT COMBINED) ================= */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT IMAGE */}
          <img
            src="/2.png"
            alt="Healthcare collaboration"
            className="rounded-3xl shadow-xl hover:scale-[1.02] transition duration-300"
          />

          {/* RIGHT CONTENT */}
          <div className="space-y-8">

            {/* Mission */}
            <div className="bg-white border border-[var(--card-border)] rounded-3xl p-10 hover:shadow-xl transition">
              <h3 className="text-2xl font-bold text-[var(--msdee-primary)] mb-4">
                Our Mission
              </h3>
              <p className="text-[var(--muted-text)] leading-relaxed">
                To empower healthcare organizations by delivering reliable, compliant,
                and technology-enabled support services that improve operational
                efficiency, financial performance, and patient satisfaction.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-white border border-[var(--card-border)] rounded-3xl p-10 hover:shadow-xl transition">
              <h3 className="text-2xl font-bold text-[var(--msdee-primary)] mb-4">
                Our Vision
              </h3>
              <p className="text-[var(--muted-text)] leading-relaxed">
                To become a globally recognized healthcare outsourcing partner trusted
                for excellence, transparency, and consistent delivery of measurable
                results.
              </p>
            </div>

          </div>
        </div>

        {/* ================= CORE VALUES ================= */}
        <div>
          <h2 className="text-3xl font-extrabold text-center mb-14">
            Our <span className="text-[var(--msdee-primary)]">Core Values</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              ["Integrity & Compliance", "Strict adherence to healthcare regulations and ethical standards."],
              ["Quality & Accuracy", "Multi-layer quality controls ensuring consistent outcomes."],
              ["Client Partnership", "We operate as an extension of our clients’ teams."],
              ["Continuous Improvement", "Ongoing optimization to meet evolving healthcare needs."],
            ].map((v, i) => (
              <div
                key={i}
                className="bg-white border border-[var(--card-border)] rounded-2xl p-8 hover:-translate-y-2 hover:shadow-xl transition duration-300"
              >
                <h4 className="font-semibold text-[var(--msdee-primary)] mb-2">
                  {v[0]}
                </h4>
                <p className="text-sm text-[var(--muted-text)]">
                  {v[1]}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ================= JOURNEY ================= */}
        <div>
          <h2 className="text-3xl font-extrabold text-center mb-14">
            Our <span className="text-[var(--msdee-primary)]">Journey</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
            {[
              ["Foundation", "Established with a focus on healthcare support excellence and compliance-driven delivery."],
              ["Service Expansion", "Expanded across billing, coding, data management, and patient support services."],
              ["Global Delivery", "Built scalable delivery models with 24/7 global operations."],
              ["Today", "Trusted healthcare outsourcing partner delivering secure and measurable outcomes."],
            ].map((step, i) => (
              <div
                key={i}
                className="bg-white border border-[var(--card-border)] rounded-3xl p-8 hover:shadow-xl transition"
              >
                <h4 className="text-lg font-semibold text-[var(--msdee-primary)] mb-3">
                  {step[0]}
                </h4>
                <p className="text-[var(--muted-text)] leading-relaxed">
                  {step[1]}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ================= PEOPLE & EXPERTISE ================= */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <img
            src="/3.png"
            alt="Healthcare operations team"
            className="rounded-3xl shadow-lg hover:scale-[1.02] transition duration-300"
          />

          <div>
            <h2 className="text-3xl font-extrabold mb-6">
              Our <span className="text-[var(--msdee-primary)]">People & Expertise</span>
            </h2>

            <p className="text-[var(--muted-text)] leading-relaxed mb-4">
              Our teams include trained healthcare professionals, certified coders,
              quality analysts, and support specialists with deep operational expertise.
            </p>

            <p className="text-[var(--muted-text)] leading-relaxed">
              With a strong focus on compliance, accuracy, and continuous improvement,
              our people-driven approach ensures consistent delivery of high-quality
              outcomes aligned with client expectations.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
