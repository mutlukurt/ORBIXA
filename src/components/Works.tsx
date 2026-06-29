"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export default function Works() {
  const projects = [
    {
      num: "001",
      title: "Orbixa — Immersive Spatial Exhibition Platform",
      tags: ["Spatial Web", "3D Architecture"],
      image: "/images/project1_spatial.webp",
    },
    {
      num: "002",
      title: "NeuroNexus — Spatial Neural Analytics Suite",
      tags: ["Interface Design", "AI Tech"],
      image: "/images/project2_agentai.webp",
    },
    {
      num: "003",
      title: "AeroGlance — Autonomous Hyper-Jet Interactive Experience",
      tags: ["Luxury Web", "Automotive"],
      image: "/images/project3_aerolight.webp",
    },
  ];

  return (
    <section
      id="works"
      style={{
        padding: "120px 0",
        backgroundColor: "var(--bg-light)",
      }}
    >
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-num">/ 003</span>
          <span className="section-title">Our Creative Journey</span>
        </div>

        {/* Headline */}
        <div style={{ marginBottom: "80px" }}>
          <h2
            style={{
              fontFamily: "var(--font-syne)",
              fontSize: "clamp(2.5rem, 5vw, 5rem)",
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
            }}
          >
            Latest Works
          </h2>
        </div>

        {/* Project List */}
        <div style={{ display: "flex", flexDirection: "column", gap: "100px" }}>
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 2fr",
                gap: "50px",
                alignItems: "center",
              }}
              className="project-row"
            >
              {/* Left text info */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: "24px",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-plus-jakarta)",
                    fontSize: "0.95rem",
                    fontWeight: 600,
                    color: "var(--text-muted)",
                  }}
                >
                  / {project.num}
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-syne)",
                    fontSize: "2rem",
                    fontWeight: 700,
                    lineHeight: 1.2,
                    color: "var(--text-dark)",
                  }}
                >
                  {project.title}
                </h3>
                {/* Tags */}
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  {project.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      style={{
                        padding: "6px 14px",
                        borderRadius: "100px",
                        border: "1px solid var(--border-light)",
                        fontSize: "0.75rem",
                        fontWeight: 500,
                        color: "var(--text-muted)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right image card with custom zoom hover */}
              <motion.div
                style={{
                  position: "relative",
                  width: "100%",
                  aspectRatio: "16/10",
                  borderRadius: "20px",
                  overflow: "hidden",
                  boxShadow: "0 10px 40px rgba(0,0,0,0.06)",
                  cursor: "pointer",
                }}
                whileHover="hover"
              >
                {/* Image zoom wrapper */}
                <motion.div
                  style={{ position: "relative", width: "100%", height: "100%" }}
                  variants={{
                    hover: { scale: 1.05 },
                  }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    style={{ objectFit: "cover" }}
                  />
                </motion.div>

                {/* Dark overlay reveal */}
                <motion.div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "rgba(31, 31, 31, 0.4)", // transparent deep graphite
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    opacity: 0,
                  }}
                  variants={{
                    hover: { opacity: 1 },
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <div
                    style={{
                      width: "64px",
                      height: "64px",
                      borderRadius: "50%",
                      backgroundColor: "var(--bg-light)",
                      color: "var(--text-dark)",
                      boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
                    }}
                    className="flex-center"
                  >
                    <ArrowUpRight size={24} />
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Call to Action */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: "100px",
          }}
        >
          <motion.button
            onClick={() => {
              const el = document.getElementById("contact");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="btn-secondary"
            style={{
              padding: "16px 36px",
              fontSize: "1.1rem",
              borderRadius: "100px",
            }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            Start a Project
            <span style={{ marginLeft: "15px" }}><ArrowUpRight size={18} /></span>
          </motion.button>
        </div>
      </div>
    </section>
  );
}
