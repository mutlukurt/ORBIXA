"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

export default function Blog() {
  const articles = [
    {
      date: "June 29 • Awards",
      title: "ORBIXA wins Spatial Studio of the Year at CSS Design Awards 2025",
      image: "/images/article1_clean.webp",
    },
    {
      date: "July 01 • UX Design",
      title: "Solving Depth & Navigational Painpoints in 3D Web Architectures",
      image: "/images/article2_clean.webp",
    },
    {
      date: "June 30 • Typography",
      title: "The Architecture of Modern Typography: A Deep Dive with Syne & Sans-Serif Pairs",
      image: "/images/article3_clean.webp",
    },
  ];

  return (
    <section
      id="blog"
      style={{
        padding: "120px 0",
        backgroundColor: "var(--bg-light)",
        borderTop: "1px solid var(--border-light)",
      }}
    >
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-num">/ 011</span>
          <span className="section-title">Blog</span>
        </div>

        {/* Headline */}
        <div style={{ marginBottom: "60px" }}>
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
            Latest Articles
          </h2>
        </div>

        {/* Article Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "30px",
          }}
          className="blog-grid"
        >
          {articles.map((article, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
              style={{
                display: "flex",
                flexDirection: "column",
                cursor: "pointer",
              }}
              whileHover="hover"
            >
              {/* Image card wrapper */}
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  aspectRatio: "16/10",
                  borderRadius: "16px",
                  overflow: "hidden",
                  marginBottom: "24px",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.04)",
                }}
              >
                <motion.div
                  style={{ position: "relative", width: "100%", height: "100%" }}
                  variants={{
                    hover: { scale: 1.05 },
                  }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    style={{ objectFit: "cover" }}
                  />
                </motion.div>
              </div>

              {/* Meta information */}
              <span
                style={{
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  color: "var(--text-muted)",
                  marginBottom: "10px",
                }}
              >
                {article.date}
              </span>

              {/* Title */}
              <h3
                style={{
                  fontFamily: "var(--font-syne)",
                  fontSize: "1.35rem",
                  fontWeight: 700,
                  lineHeight: 1.3,
                  color: "var(--text-dark)",
                }}
              >
                {article.title}
              </h3>
            </motion.article>
          ))}
        </div>

        {/* Bottom CTA Button */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: "80px",
          }}
        >
          <motion.button
            onClick={() => {
              const el = document.getElementById("contact");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="btn-primary"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            Start a Project
            <span style={{ marginLeft: "10px" }}>
              <ArrowUpRight size={16} />
            </span>
          </motion.button>
        </div>
      </div>
    </section>
  );
}
