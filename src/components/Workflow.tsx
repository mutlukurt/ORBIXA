"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Workflow() {
  const steps = [
    {
      num: "001",
      step: "Step 01",
      title: "Discovery & Strategy",
      desc: "We listen to users to understand their pain points and give rough cost and time estimates.",
      image: "/images/process_discovery_v2.webp",
    },
    {
      num: "002",
      step: "Step 02",
      title: "Planning & Ideation",
      desc: "We map out user flows, information architecture, and core project specifications.",
      image: "/images/process_planning_v2.webp",
    },
    {
      num: "003",
      step: "Step 03",
      title: "Design & Development",
      desc: "We craft high-fidelity UI systems, dynamic prototypes, and write clean Next.js code.",
      image: "/images/process_development_v2.webp",
    },
    {
      num: "004",
      step: "Step 04",
      title: "Testing & Refinement",
      desc: "We run quality assurance audits, optimize performance metrics, and prepare for launch.",
      image: "/images/process_testing_v2.webp",
    },
  ];

  return (
    <section
      id="workflow"
      style={{
        padding: "120px 0",
        backgroundColor: "var(--bg-light)",
        borderTop: "1px solid var(--border-light)",
      }}
    >
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-num">/ 004</span>
          <span className="section-title">Process Workflow</span>
        </div>

        {/* Title and Description Row */}
        <div
          className="section-desc-row"
          style={{
            display: "grid",
            gridTemplateColumns: "1.5fr 1fr",
            gap: "50px",
            alignItems: "end",
            marginBottom: "80px",
          }}
        >
          <h2
            style={{
              fontFamily: "var(--font-syne)",
              fontSize: "clamp(2.5rem, 5vw, 5rem)",
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              color: "var(--text-dark)",
            }}
          >
            The Journey to a Successful Product
          </h2>
          <p
            style={{
              fontFamily: "var(--font-plus-jakarta)",
              fontSize: "1.05rem",
              color: "var(--text-muted)",
              maxWidth: "400px",
              lineHeight: 1.6,
            }}
          >
            We keep things lean and collaborative — so ideas go from concept to launch without the chaos.
          </p>
        </div>

        {/* Step Columns */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "24px",
            marginTop: "60px",
          }}
        >
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
              style={{
                backgroundColor: "var(--bg-light-alt)", // soft ash white
                borderRadius: "20px",
                padding: "30px",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
                minHeight: "400px",
                justifyContent: "space-between",
                border: "1px solid rgba(0, 0, 0, 0.03)",
                boxShadow: "0 4px 20px rgba(0,0,0,0.02)",
              }}
              whileHover={{ y: -8, boxShadow: "0 15px 35px rgba(0,0,0,0.05)" }}
            >
              {/* Top part */}
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "0.85rem",
                    fontWeight: 600,
                    color: "var(--text-muted)",
                  }}
                >
                  <span>/ {step.num}</span>
                  <span>{step.step}</span>
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-syne)",
                    fontSize: "1.5rem",
                    fontWeight: 700,
                    color: "var(--text-dark)",
                  }}
                >
                  {step.title}
                </h3>
                <p style={{ fontSize: "0.9rem", color: "var(--text-muted)" }}>{step.desc}</p>
              </div>

              {/* Bottom part: Image or placeholder */}
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  height: "150px",
                  borderRadius: "12px",
                  overflow: "hidden",
                  marginTop: "20px",
                }}
              >
                <Image
                  src={step.image}
                  alt={step.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
