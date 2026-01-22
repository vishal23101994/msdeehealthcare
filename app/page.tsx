"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export default function HomePage() {
  const mountRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number | null>(null);
  const [startAnimation, setStartAnimation] = useState(false);

  /* ===== Lazy animation start ===== */
  useEffect(() => {
    if (!mountRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartAnimation(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(mountRef.current);
    return () => observer.disconnect();
  }, []);

  /* ===== Three.js Globe ===== */
  useEffect(() => {
    if (!startAnimation || !mountRef.current) return;

    const container = mountRef.current;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 1, 1000);
    camera.position.z = 260;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: false,
      powerPreference: "low-power",
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    const resize = () => {
      const { width, height } = container.getBoundingClientRect();
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    const globe = new THREE.Mesh(
      new THREE.SphereGeometry(70, 48, 48),
      new THREE.MeshBasicMaterial({
        color: 0x1e6f6a,
        wireframe: true,
        transparent: true,
        opacity: 0.35,
      })
    );
    globe.position.x = 60;
    globe.rotation.z = THREE.MathUtils.degToRad(23.5);
    scene.add(globe);

    const dotsGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(700 * 3);
    for (let i = 0; i < positions.length; i++) {
      positions[i] = (Math.random() - 0.5) * 170;
    }
    dotsGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const dots = new THREE.Points(
      dotsGeometry,
      new THREE.PointsMaterial({
        color: 0x6b1f4a,
        size: 1,
        opacity: 0.6,
        transparent: true,
      })
    );
    dots.position.x = -30;
    scene.add(dots);

    const animate = () => {
      globe.rotation.y += 0.0006;
      dots.rotation.y += 0.0003;
      renderer.render(scene, camera);
      frameRef.current = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      resizeObserver.disconnect();
      renderer.dispose();
      container.removeChild(renderer.domElement);
    };
  }, [startAnimation]);

  return (
    <>
      {/* ================= HERO ================= */}
      <section className="relative min-h-screen pt-28 overflow-hidden
                          bg-gradient-to-b from-[#0f172a] via-[#1e293b] to-[#0f172a]">
        <div className="absolute inset-0 bg-black/40" />
        <div ref={mountRef} className="absolute inset-0 hidden lg:block pointer-events-none" />

        <div className="relative z-10 min-h-screen flex items-center">
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h1 className="text-white text-5xl md:text-6xl font-extrabold leading-tight">
                Experts in <br />
                <span className="text-[var(--msdee-primary)]">
                  Risk Adjustment Coding
                </span>
              </h1>

              <p className="text-slate-300 text-lg max-w-xl">
                Delivering compliant, scalable, and audit-ready healthcare
                coding solutions for payers and providers.
              </p>

              <div className="flex gap-4">
                <a
                  href="/contact"
                  className="bg-[var(--msdee-primary)] px-8 py-4 rounded-xl
                             text-white font-semibold hover:opacity-90 transition"
                >
                  Consult Now
                </a>
                <a
                  href="/contact"
                  className="border border-white/30 px-8 py-4 rounded-xl
                             text-white font-semibold hover:bg-white/10 transition"
                >
                  Contact Us
                </a>
              </div>
            </div>
            <div />
          </div>
        </div>
      </section>

      {/* ================= STATS ================= */}
      <section className="bg-[#0f172a] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-8 text-center">
            {[
              ["250+ Coders", "Certified CPC / CRC Professionals"],
              ["1M+", "Charts Processed Annually"],
              ["97%+", "Risk Adjustment Coding Accuracy"],
              ["Compliance", "HIPAA & ISO Aligned"],
              ["24×7×365", "Global Delivery Model"],
            ].map(([title, desc], i) => (
              <div
                key={i}
                className="bg-[#111827] border border-white/10 rounded-3xl
                           p-8 hover:bg-[#1f2937] transition"
              >
                <h3 className="text-2xl font-extrabold text-[var(--msdee-primary)] mb-2">
                  {title}
                </h3>
                <p className="text-sm text-slate-300">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= EXPLORE ================= */}
      <section className="bg-[#1e293b] py-28">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-extrabold text-center text-white mb-20">
            Discover <span className="text-[var(--msdee-primary)]">MSDEE Healthcare</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                title: "About Us",
                desc:
                  "Learn about our healthcare-first mindset, compliance-driven culture, and operational excellence.",
                link: "/about",
              },
              {
                title: "Our Services",
                desc:
                  "Specialized risk adjustment, HEDIS abstraction, RADV audits, and QA services.",
                link: "/services",
              },
              {
                title: "Why MSDEE",
                desc:
                  "Understand what sets us apart through quality benchmarks and delivery rigor.",
                link: "/why-us",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-[#111827] border border-white/10 rounded-3xl
                           p-10 hover:-translate-y-2 hover:bg-[#1f2937]
                           transition duration-300"
              >
                <h3 className="text-xl font-semibold text-[var(--msdee-primary)] mb-4">
                  {item.title}
                </h3>
                <p className="text-slate-300 mb-6 leading-relaxed">
                  {item.desc}
                </p>
                <a
                  href={item.link}
                  className="font-semibold text-[var(--msdee-primary)] hover:underline"
                >
                  Explore →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= INDUSTRIES ================= */}
      <section className="bg-[#0f172a] py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-extrabold text-white mb-14">
            Industries <span className="text-[var(--msdee-primary)]">We Support</span>
          </h2>

          <div className="grid md:grid-cols-4 gap-10">
            {[
              "Hospitals & Health Systems",
              "Clinics & Physician Practices",
              "Medical Billing Companies",
              "Healthcare Networks & Groups",
            ].map((item, i) => (
              <div
                key={i}
                className="bg-[#111827] border border-white/10
                           rounded-2xl p-8 font-semibold text-slate-200"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= VALUE PROP ================= */}
      <section className="bg-[#1e293b] py-28">
        <div className="max-w-5xl mx-auto px-6 text-center space-y-6">
          <h2 className="text-4xl font-extrabold text-white">
            Purpose-Built for{" "}
            <span className="text-[var(--msdee-primary)]">Healthcare Excellence</span>
          </h2>
          <p className="text-slate-300 text-lg leading-relaxed">
            MSDEE Healthcare enables organizations to reduce administrative
            burden, improve coding accuracy, ensure compliance, and scale
            operations with confidence.
          </p>
        </div>
      </section>
    </>
  );
}
