"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";

export default function Testimonials() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      quote:
        "A studio with passionate, professional and full creativity. Much more than I expected. Great services, high quality products & affordable.",
      author: "ADAM BARRON",
      role: "President, Newzky Jsc",
    },
    {
      quote:
        "ORBIXA elevated our digital product into a spatial dimension. Their attention to motion design and fluid interaction is state-of-the-art.",
      author: "SARAH CONNER",
      role: "VP of Design, Cyberdyne Systems",
    },
  ];

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const partners = [
    "zantic",
    "BookStore",
    "Wager",
    "Unicoin",
    "Crona",
  ];

  return (
    <section
      id="testimonials"
      className="section-dark"
      style={{
        padding: "120px 0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background Ripple Image */}
      <div style={{ position: "absolute", inset: 0, zIndex: 1 }}>
        <Image
          src="/images/testimonial_bg.webp"
          alt="Reflective Liquid ripples"
          fill
          sizes="100vw"
          style={{ objectFit: "cover", opacity: 0.15 }}
        />
        {/* Soft dark vignette */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(circle at center, transparent 20%, rgba(31, 31, 31, 0.8) 80%)",
          }}
        ></div>
      </div>

      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        {/* Section Header */}
        <div className="section-header">
          <span className="section-num">/ 008</span>
          <span className="section-title">Testimonials</span>
        </div>

        {/* Content Slider */}
        <div
          style={{
            maxWidth: "900px",
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            padding: "40px 0",
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              style={{ display: "flex", flexDirection: "column", alignItems: "center" }}
            >
              <blockquote
                style={{
                  fontFamily: "var(--font-syne)",
                  fontSize: "clamp(1.5rem, 3vw, 3rem)",
                  fontWeight: 700,
                  lineHeight: 1.3,
                  letterSpacing: "-0.02em",
                  color: "var(--text-white)",
                  marginBottom: "40px",
                }}
              >
                “ {slides[currentSlide].quote} ”
              </blockquote>

              <div
                style={{
                  fontFamily: "var(--font-plus-jakarta)",
                  fontSize: "1.1rem",
                  fontWeight: 700,
                  color: "var(--text-light)",
                  marginBottom: "6px",
                }}
              >
                {slides[currentSlide].author}
              </div>
              <div
                style={{
                  fontSize: "0.85rem",
                  color: "var(--text-muted)",
                  fontWeight: 500,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                {slides[currentSlide].role}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slider Arrows */}
          <div style={{ display: "flex", gap: "20px", marginTop: "50px" }}>
            <motion.button
              onClick={handlePrev}
              aria-label="Previous testimonial"
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "50%",
                backgroundColor: "rgba(255, 255, 255, 0.08)",
                border: "1px solid rgba(255, 255, 255, 0.15)",
                color: "#ffffff",
                cursor: "pointer",
              }}
              className="flex-center"
              whileHover={{ scale: 1.05, backgroundColor: "var(--bg-light)", color: "var(--bg-secondary)" }}
              whileTap={{ scale: 0.95 }}
            >
              <ArrowLeft size={16} />
            </motion.button>

            <motion.button
              onClick={handleNext}
              aria-label="Next testimonial"
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "50%",
                backgroundColor: "rgba(255, 255, 255, 0.08)",
                border: "1px solid rgba(255, 255, 255, 0.15)",
                color: "#ffffff",
                cursor: "pointer",
              }}
              className="flex-center"
              whileHover={{ scale: 1.05, backgroundColor: "var(--bg-light)", color: "var(--bg-secondary)" }}
              whileTap={{ scale: 0.95 }}
            >
              <ArrowRight size={16} />
            </motion.button>
          </div>
        </div>

        {/* Partner Logos Footer */}
        <div
          style={{
            borderTop: "1px solid var(--border-dark)",
            paddingTop: "40px",
            marginTop: "80px",
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "30px",
            opacity: 0.5,
          }}
          className="testimonials-partners"
        >
          {partners.map((partner, index) => (
            <span
              key={index}
              style={{
                fontFamily: "var(--font-syne)",
                fontSize: "1.5rem",
                fontWeight: 700,
                color: "var(--text-light)",
                letterSpacing: "-0.03em",
              }}
            >
              {partner}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
