"use client";

import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import Image from "next/image";

export default function WhyChooseUs() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="why-choose-us"
      style={{
        padding: "120px 0",
        backgroundColor: "var(--bg-light)",
        borderTop: "1px solid var(--border-light)",
      }}
    >
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-num">/ 006</span>
          <span className="section-title">Why Choose Us</span>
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
            Partnership, Not Just Projects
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
            Skip the hiring maze - get an entire creative powerhouse at your fingertips.
          </p>
        </div>

        {/* Grid Layout Container */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(12, 1fr)",
            gap: "24px",
          }}
          className="why-choose-us-grid"
        >
          {/* Column Left (Grid of cards) - takes 8 spans */}
          <div
            style={{
              gridColumn: "span 8",
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "24px",
            }}
            className="col-left"
          >
            {/* Card 1: 200+ Clients */}
            <motion.div
              style={{
                backgroundColor: "var(--bg-light-alt)",
                borderRadius: "20px",
                padding: "30px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                border: "1px solid rgba(0,0,0,0.03)",
              }}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <div style={{ display: "flex", gap: "5px", marginBottom: "10px" }}>
                {[1, 2, 3, 4, 5].map((s) => (
                  <span key={s} style={{ color: "#FFB300", fontSize: "1.2rem" }}>★</span>
                ))}
              </div>
              <p style={{ fontFamily: "var(--font-syne)", fontSize: "1.75rem", fontWeight: 700, margin: 0 }}>200+</p>
              <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>Satisfied clients worldwide</p>
            </motion.div>

            {/* Card 2: Tools */}
            <motion.div
              style={{
                backgroundColor: "var(--bg-light-alt)",
                borderRadius: "20px",
                padding: "30px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                border: "1px solid rgba(0,0,0,0.03)",
              }}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase", marginBottom: "12px", fontWeight: 700, margin: 0 }}>
                Tools & Integration
              </p>
              <div style={{ display: "flex", gap: "15px", flexWrap: "wrap", fontWeight: 700, fontSize: "0.85rem", color: "var(--text-dark)", opacity: 0.8 }}>
                <span>Figma</span>
                <span>Notion</span>
                <span>Framer</span>
                <span>Slack</span>
                <span>Github</span>
              </div>
            </motion.div>

            {/* Card 3: 24/7 care */}
            <motion.div
              style={{
                backgroundColor: "var(--bg-light-alt)",
                borderRadius: "20px",
                padding: "30px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                border: "1px solid rgba(0,0,0,0.03)",
              }}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <h3 style={{ fontFamily: "var(--font-syne)", fontSize: "1.3rem", fontWeight: 700 }}>24/7 priority care</h3>
              <p style={{ fontSize: "0.9rem", color: "var(--text-muted)" }}>
                Receive priority treatment for urgent tasks, with an average response time of 24 hours for high-priority clients.
              </p>
            </motion.div>

            {/* Card 4: Tailored perfection */}
            <motion.div
              style={{
                backgroundColor: "var(--bg-light-alt)",
                borderRadius: "20px",
                padding: "30px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                border: "1px solid rgba(0,0,0,0.03)",
              }}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <h3 style={{ fontFamily: "var(--font-syne)", fontSize: "1.3rem", fontWeight: 700 }}>Tailored perfection</h3>
              <p style={{ fontSize: "0.9rem", color: "var(--text-muted)" }}>
                Request custom revisions at any time. We provide up to 5 minor revisions post-launch to keep things looking fresh.
              </p>
            </motion.div>

            {/* Card 5: Proven Expertise */}
            <motion.div
              style={{
                backgroundColor: "var(--bg-light-alt)",
                borderRadius: "20px",
                padding: "30px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                border: "1px solid rgba(0,0,0,0.03)",
              }}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <h3 style={{ fontFamily: "var(--font-syne)", fontSize: "1.3rem", fontWeight: 700 }}>Proven Expertise</h3>
              <p style={{ fontSize: "0.9rem", color: "var(--text-muted)" }}>
                We've helped multiple brands and businesses create stunning, high-impact designs that drive results.
              </p>
            </motion.div>

            {/* Card 6: Future-Ready */}
            <motion.div
              style={{
                backgroundColor: "var(--bg-light-alt)",
                borderRadius: "20px",
                padding: "30px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                border: "1px solid rgba(0,0,0,0.03)",
              }}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <h3 style={{ fontFamily: "var(--font-syne)", fontSize: "1.3rem", fontWeight: 700 }}>Future-Ready Solutions</h3>
              <p style={{ fontSize: "0.9rem", color: "var(--text-muted)" }}>
                Our designs grow with your brand, ensuring long-term success and adaptability.
              </p>
            </motion.div>
          </div>

          {/* Column Right (Tall Card) - takes 4 spans */}
          <div
            style={{
              gridColumn: "span 4",
            }}
            className="col-right"
          >
            <motion.div
              style={{
                position: "relative",
                height: "100%",
                borderRadius: "20px",
                overflow: "hidden",
                padding: "40px 30px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                color: "var(--text-white)",
                boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
                minHeight: "500px",
              }}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              {/* Background Image with Dark Overlay */}
              <div style={{ position: "absolute", inset: 0, zIndex: 1 }}>
                <Image
                  src="/images/team_collaboration.webp"
                  alt="Creative Collaboration"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  style={{ objectFit: "cover" }}
                />
                <div style={{ position: "absolute", inset: 0, backgroundColor: "rgba(31, 31, 31, 0.85)" }}></div>
              </div>

              {/* Card content */}
              <div style={{ position: "relative", zIndex: 2 }}>
                <h3
                  style={{
                    fontFamily: "var(--font-syne)",
                    fontSize: "1.85rem",
                    fontWeight: 700,
                    lineHeight: 1.2,
                    marginBottom: "30px",
                    color: "var(--text-white)",
                  }}
                >
                  Strategic solutions impact
                </h3>

                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "16px" }}>
                  {[
                    "Tailored strategy",
                    "High Quality output",
                    "Timely delivery",
                    "Transparent process",
                    "Post-Launch support",
                  ].map((item, idx) => (
                    <li key={idx} style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: "0.95rem" }}>
                      <div
                        style={{
                          width: "20px",
                          height: "20px",
                          borderRadius: "50%",
                          backgroundColor: "rgba(255,255,255,0.15)",
                        }}
                        className="flex-center"
                      >
                        <Check size={12} color="#ffffff" />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{ position: "relative", zIndex: 2, marginTop: "40px" }}>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="btn-dark"
                  style={{ width: "100%" }}
                >
                  Start a Project
                  <span><ArrowRight size={16} /></span>
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
