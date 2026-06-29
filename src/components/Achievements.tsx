"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import Image from "next/image";

export default function Achievements() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 220, mass: 0.4 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  useEffect(() => {
    setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
    const handleOutsideClick = () => {
      setHoveredIndex(null);
    };
    const handleScroll = () => {
      setHoveredIndex(null);
    };
    window.addEventListener("click", handleOutsideClick);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("click", handleOutsideClick);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleRowClick = (e: React.MouseEvent, index: number) => {
    e.stopPropagation();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    // Image size: 280x180 on desktop, but we need to keep it in viewport
    const imgW = vw < 768 ? 200 : 280;
    const imgH = vw < 768 ? 130 : 180;
    const offsetX = 20;
    const offsetY = -90;
    // Clamp so image doesn't overflow right or bottom
    let cx = e.clientX;
    let cy = e.clientY;
    // Ensure image + offset fits in viewport
    if (cx + offsetX + imgW > vw) {
      cx = vw - imgW - 20;
    }
    if (cy + offsetY < 0) {
      cy = imgH + 10;
    }
    if (cy + offsetY + imgH > vh) {
      cy = vh - imgH - 10;
    }
    mouseX.jump(cx);
    mouseY.jump(cy);
    springX.jump(cx);
    springY.jump(cy);
    if (hoveredIndex === index) {
      setHoveredIndex(null);
    } else {
      setHoveredIndex(index);
    }
  };

  const awards = [
    {
      brand: "AWWWARDS",
      name: "SOTY 2025 - 1st Winner",
      date: "MAY 2025",
      image: "/images/award_soty2025_clean.webp",
    },
    {
      brand: "CSS AWWWARDS",
      name: "Top 5 Best of eCommerce Websites 2025",
      date: "MAY 2025",
      image: "/images/award_ecommerce_clean.webp",
    },
    {
      brand: "AWWWARDS",
      name: "SOTY 2024 - 3rd Winner",
      date: "MAY 2024",
      image: "/images/award_soty2024_clean.webp",
    },
    {
      brand: "BEHANCE",
      name: "Winner - US Behance Portfolio Review 2024",
      date: "MAY 2024",
      image: "/images/award_behance_clean.webp",
    },
    {
      brand: "AWWWARDS",
      name: "SOTY 2023 - 2nd Winner",
      date: "MAY 2023",
      image: "/images/award_soty2023_clean.webp",
    },
  ];

  const handleMouseMove = (e: React.MouseEvent) => {
    mouseX.set(e.clientX);
    mouseY.set(e.clientY);
  };

  return (
    <section
      id="achievements"
      style={{
        padding: "120px 0",
        backgroundColor: "var(--bg-light)",
        borderTop: "1px solid var(--border-light)",
        position: "relative",
      }}
      onMouseMove={handleMouseMove}
    >
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-num">/ 008</span>
          <span className="section-title">Achievements</span>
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
            Recognized For Creative Excellence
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
            Our dedication to creativity, innovation, and quality has earned us recognition from industry leaders.
          </p>
        </div>

        {/* Awards Table */}
        <div style={{ marginTop: "60px" }}>
          {/* Table Header */}
          <div
            className="achievements-header-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 2fr 1fr",
              paddingBottom: "20px",
              borderBottom: "1px solid var(--border-light)",
              fontSize: "0.85rem",
              fontWeight: 600,
              color: "var(--text-muted)",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            <span>Prize Brand</span>
            <span>Prize Name</span>
            <span style={{ textAlign: "right" }}>Date</span>
          </div>

          {/* Table Rows */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            {awards.map((award, index) => (
              <div
                key={index}
                onMouseEnter={!isTouchDevice ? () => setHoveredIndex(index) : undefined}
                onMouseLeave={!isTouchDevice ? () => setHoveredIndex(null) : undefined}
                onClick={(e) => handleRowClick(e, index)}
                className="achievements-row-grid"
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 2fr 1fr",
                  padding: "35px 0",
                  borderBottom: "1px solid var(--border-light)",
                  cursor: "pointer",
                  alignItems: "center",
                  transition: "all 0.3s ease",
                  backgroundColor: hoveredIndex === index ? "rgba(0,0,0,0.02)" : "transparent",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-plus-jakarta)",
                    fontSize: "0.9rem",
                    fontWeight: 700,
                    color: hoveredIndex === index ? "var(--text-dark)" : "var(--text-muted)",
                    transition: "color 0.3s ease",
                  }}
                >
                  {award.brand}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-syne)",
                    fontSize: "1.5rem",
                    fontWeight: 700,
                    color: "var(--text-dark)",
                    transition: "transform 0.3s ease",
                    transform: hoveredIndex === index ? "translateX(10px)" : "none",
                    display: "inline-block",
                  }}
                >
                  {award.name}
                </span>
                <span
                  style={{
                    textAlign: "right",
                    fontSize: "0.9rem",
                    color: "var(--text-muted)",
                    fontWeight: 500,
                  }}
                >
                  {award.date}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Hover Image Reveal tracking the cursor */}
      <AnimatePresence>
        {hoveredIndex !== null && (
          <motion.div
            key={hoveredIndex}
            className="achievements-floating-reveal"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              x: springX,
              y: springY,
              marginLeft: "20px",
              marginTop: "-90px",
              width: "280px",
              height: "180px",
              pointerEvents: "none",
              zIndex: 1000,
              borderRadius: "12px",
              overflow: "hidden",
              boxShadow: "0 15px 40px rgba(0,0,0,0.25)",
              border: "1px solid rgba(255,255,255,0.2)",
            }}
          >
            <Image
              src={awards[hoveredIndex].image}
              alt="Award Preview"
              fill
              sizes="280px"
              style={{ objectFit: "cover" }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
