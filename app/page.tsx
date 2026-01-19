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

  /* ===== Three.js ===== */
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
        opacity: 0.4,
      })
    );
    globe.position.x = 55;
    globe.rotation.z = THREE.MathUtils.degToRad(23.5);
    scene.add(globe);

    const dotsGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(600 * 3);
    for (let i = 0; i < positions.length; i++) {
      positions[i] = (Math.random() - 0.5) * 160;
    }
    dotsGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const dots = new THREE.Points(
      dotsGeometry,
      new THREE.PointsMaterial({
        color: 0x6b1f4a,
        size: 1,
        opacity: 0.7,
        transparent: true,
      })
    );
    dots.position.x = -20;
    scene.add(dots);

    const animate = () => {
      globe.rotation.y += 0.0007;
      dots.rotation.y += 0.0004;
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
      <section className="relative min-h-screen bg-[var(--hero-bg)] pt-28 overflow-hidden">
        <div className="absolute inset-0 bg-black/30" />
        <div ref={mountRef} className="absolute inset-0 hidden lg:block pointer-events-none" />

        <div className="relative z-10 min-h-screen flex items-center">
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-white text-5xl md:text-6xl font-extrabold mb-6">
                Seamless Healthcare Support,<br />
                <span className="text-[var(--msdee-primary)]">Globally Connected</span>
              </h1>
              <p className="text-white/90 text-lg max-w-xl mb-8">
                Secure, compliant, and scalable healthcare BPO solutions
                designed to simplify operations and improve outcomes.
              </p>
              <div className="flex gap-4">
                <a href="/contact" className="bg-[var(--msdee-primary)] px-8 py-4 rounded-xl text-white font-semibold">
                  Consult Now
                </a>
                <a href="/contact" className="border border-white px-8 py-4 rounded-xl text-white font-semibold">
                  Contact Us
                </a>
              </div>
            </div>
            <div />
          </div>
        </div>
      </section>

      {/* ================= EXPLORE PAGES ================= */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-extrabold text-center mb-16">
            Discover <span className="text-[var(--msdee-primary)]">MSDEE Healthcare</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                title: "About Us",
                desc:
                  "Learn about our healthcare-first mindset, compliance-driven culture, and mission to support global healthcare organizations.",
                link: "/about",
              },
              {
                title: "Our Services",
                desc:
                  "End-to-end healthcare BPO services including medical billing, coding, data management, and patient support.",
                link: "/services",
              },
              {
                title: "Why MSDEE",
                desc:
                  "Discover what sets us apart — domain expertise, HIPAA-aligned operations, and scalable global delivery.",
                link: "/why-us",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-[var(--page-bg)] border border-[var(--card-border)] rounded-3xl p-10 hover:-translate-y-2 hover:shadow-xl transition duration-300"
              >
                <h3 className="text-xl font-semibold text-[var(--msdee-primary)] mb-4">
                  {item.title}
                </h3>
                <p className="text-[var(--muted-text)] mb-6 leading-relaxed">
                  {item.desc}
                </p>
                <a href={item.link} className="font-semibold text-[var(--msdee-primary)] hover:underline">
                  Explore →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= INDUSTRIES ================= */}
      <section className="bg-[var(--page-bg)] py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-extrabold mb-14">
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
                className="bg-white border border-[var(--card-border)] rounded-2xl p-8 font-semibold"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= HEALTHCARE BPO VALUE ================= */}
      <section className="bg-white py-24">
        <div className="max-w-5xl mx-auto px-6 text-center space-y-6">
          <h2 className="text-4xl font-extrabold">
            Purpose-Built for <span className="text-[var(--msdee-primary)]">Healthcare BPO</span>
          </h2>
          <p className="text-[var(--muted-text)] text-lg leading-relaxed">
            MSDEE Healthcare helps organizations reduce administrative overhead,
            improve operational efficiency, ensure regulatory compliance, and
            scale healthcare support services without compromising quality.
          </p>
        </div>
      </section>
    </>
  );
}
