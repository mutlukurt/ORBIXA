"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import Image from "next/image";

export default function Services() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const services = [
    {
      num: "001",
      title: "Spatial Web Design",
      desc: "We design polished, high-fidelity spatial web experiences that align with your futuristic vision and engage your audience — across websites, interactive interfaces, and immersive marketing assets.",
      categories: ["Portfolio Sites", "Creative Portals", "SaaS Dashboards", "Brand Showcases"],
      images: ["/images/service_spatial_1_v2.webp", "/images/service_spatial_2_v2.webp", "/images/service_spatial_3_v2.webp"],
    },
    {
      num: "002",
      title: "UI Kits & Design Systems",
      desc: "We engineer pixel-perfect, scalable design systems and component libraries that ensure consistency across all your platforms. Handing over ready-to-build Figma architectures.",
      categories: ["Figma Libraries", "Design Guidelines", "Token Systems", "Component Kits"],
      images: ["/images/service_uikit_1_v2.webp", "/images/service_uikit_2_v2.webp", "/images/service_uikit_3_v2.webp"],
    },
    {
      num: "003",
      title: "Immersive Experiences",
      desc: "We craft interactive 3D spaces, WebXR environments, and scroll-driven parallax storytelling campaigns that make users feel like they are exploring a spatial dimension.",
      categories: ["WebGL Experiences", "Three.js Worlds", "Virtual Galleries", "Interactive Renders"],
      images: ["/images/service_immersive_1_v2.webp", "/images/service_immersive_2_v2.webp", "/images/service_immersive_3_v2.webp"],
    },
    {
      num: "004",
      title: "Framer Templates & Code",
      desc: "We package spatial interfaces into production-ready Framer templates and Next.js React codebases, complete with responsive layouts and advanced animations.",
      categories: ["React Code", "Next.js Templates", "Framer Modules", "Custom Interactions"],
      images: ["/images/service_framer_1_v2.webp", "/images/service_framer_2_v2.webp", "/images/service_framer_3_v2.webp"],
    },
  ];

  return (
    <section
      id="services"
      className="section-dark"
      style={{
        padding: "120px 0",
      }}
    >
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-num">/ 005</span>
          <span className="section-title">What We Do Best</span>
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
              color: "var(--text-white)",
            }}
          >
            Our Services
          </h2>
        </div>

        {/* Accordion Layout */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          {services.map((service, index) => {
            const isOpen = activeIndex === index;
            return (
              <div
                key={index}
                className="accordion-item"
                onClick={() => setActiveIndex(isOpen ? null : index)}
                style={{
                  borderBottom: index === services.length - 1 ? "1px solid var(--border-dark)" : "none",
                }}
              >
                {/* Header Row */}
                <div className="accordion-header">
                  <span className="accordion-num">/ {service.num}</span>
                  <h3 className="accordion-title" style={{ color: isOpen ? "var(--text-white)" : "var(--text-light)" }}>
                    {service.title}
                  </h3>
                  <div>
                    {isOpen ? (
                      <Minus size={24} color="var(--text-white)" />
                    ) : (
                      <Plus size={24} color="var(--text-muted)" />
                    )}
                  </div>
                </div>

                {/* Expanded content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      style={{ overflow: "hidden" }}
                    >
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "2fr 1fr",
                          gap: "40px",
                          paddingTop: "30px",
                          paddingBottom: "10px",
                          paddingLeft: "75px",
                        }}
                        className="service-expanded"
                      >
                        {/* Left Details */}
                        <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>
                          <p
                            style={{
                              fontSize: "1.1rem",
                              color: "var(--text-light)",
                              maxWidth: "650px",
                              lineHeight: 1.6,
                            }}
                          >
                            {service.desc}
                          </p>

                          {/* Category tags */}
                          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                            {service.categories.map((cat, catIdx) => (
                              <span
                                key={catIdx}
                                style={{
                                  padding: "8px 16px",
                                  borderRadius: "100px",
                                  backgroundColor: "rgba(255, 255, 255, 0.08)",
                                  fontSize: "0.8rem",
                                  fontWeight: 500,
                                  color: "var(--text-white)",
                                }}
                              >
                                {cat}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Right Floating mini-works thumbnails */}
                        <div
                          style={{
                            display: "flex",
                            gap: "10px",
                            justifyContent: "flex-end",
                            alignItems: "flex-end",
                          }}
                          className="service-thumbnails"
                        >
                          {service.images.map((img, imgIdx) => (
                            <motion.div
                              key={imgIdx}
                              initial={{ y: 20, opacity: 0 }}
                              animate={{ y: 0, opacity: 1 }}
                              transition={{ delay: imgIdx * 0.1, duration: 0.5 }}
                              style={{
                                position: "relative",
                                width: "60px",
                                height: "85px",
                                borderRadius: "6px",
                                overflow: "hidden",
                                border: "1px solid rgba(255, 255, 255, 0.15)",
                              }}
                            >
                              <Image
                                src={img}
                                alt="Service sample work"
                                fill
                                sizes="60px"
                                style={{ objectFit: "cover" }}
                              />
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
