"use client";

import { useEffect, useState, useRef } from "react";
import dynamic from "next/dynamic";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import heroMannequin from "@/assets/hero_mannequin_clean.webp";

const MobileMenu = dynamic(() => import("./MobileMenu"), { ssr: false });
export default function Hero() {
  const [time, setTime] = useState("09:41:00");
  const [menuOpen, setMenuOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Mouse position tracking for parallax
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const rawX = (e.clientX - rect.left) / rect.width - 0.5;
    const rawY = (e.clientY - rect.top) / rect.height - 0.5;
    const x = Math.max(-0.5, Math.min(0.5, rawX));
    const y = Math.max(-0.5, Math.min(0.5, rawY));
    setMousePos({ x, y });
  };

  // Scroll animations for parallax depth
  const { scrollY } = useScroll();
  const [showSticky, setShowSticky] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setShowSticky(latest > 120);
  });

  const yMannequin = useTransform(scrollY, [0, 800], [0, 100]);
  const textScale = useTransform(scrollY, [0, 600], [1, 0.9]);
  const yText = useTransform(scrollY, [0, 800], [0, 50]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      style={{
        position: "relative",
        minHeight: "100vh",
        width: "100%",
        padding: "20px",
        overflow: "hidden",
        backgroundColor: "#8C8C8C", // Medium Grey background matching reference exactly
      }}
      className="hero-section-container"
    >
      {/* Outer White Inset Rounded Frame */}
      <div
        className="hero-outer-frame"
        style={{
          border: "1px solid rgba(255, 255, 255, 0.3)",
          borderRadius: "24px",
          minHeight: "calc(100vh - 40px)",
          width: "100%",
          position: "relative",
          zIndex: 5,
        }}
      >
        <header
          className={`floating-header ${showSticky ? "floating-header--sticky" : ""}`}
        >
          {/* Logo */}
          <div
            onClick={() => scrollToSection("hero")}
            style={{
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              fontFamily: "var(--font-syne)",
              fontSize: showSticky ? "1.2rem" : "1.4rem",
              fontWeight: 700,
              letterSpacing: "-0.05em",
              color: "#FFFFFF",
              transition: "font-size 0.4s ease",
            }}
          >
            <svg
              width={showSticky ? "24" : "28"}
              height={showSticky ? "24" : "28"}
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ transition: "all 0.4s ease" }}
            >
              <rect width="40" height="40" rx="8" fill="#FFFFFF" />
              <path
                d="M12 12H28V16H18V22H26V26H18V28H12V12Z"
                fill={showSticky ? "#141414" : "#8C8C8C"}
                style={{ transition: "fill 0.4s ease" }}
              />
            </svg>
            ORBIXA
          </div>

          {/* Navigation Links */}
          <nav
            style={{
              display: "flex",
              gap: showSticky ? "24px" : "30px",
              fontSize: "0.8rem",
              fontWeight: 600,
              fontFamily: "var(--font-plus-jakarta)",
              transition: "gap 0.4s ease",
            }}
            className="desktop-nav"
          >
            {[
              { num: "01/", label: "WORKS", id: "works" },
              { num: "02/", label: "SERVICES", id: "services" },
              { num: "03/", label: "ABOUT", id: "about" },
              { num: "04/", label: "CONTACT", id: "contact" },
            ].map((link, idx) => (
              <span
                key={idx}
                onClick={() => scrollToSection(link.id)}
                style={{ cursor: "pointer", color: "#FFFFFF" }}
              >
                <span style={{ color: "rgba(255,255,255,0.6)", marginRight: "4px" }}>
                  {link.num}
                </span>
                {link.label}
              </span>
            ))}
          </nav>

          {/* Contact Details & Clock */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: showSticky ? "16px" : "40px",
              fontSize: "0.8rem",
              fontFamily: "var(--font-plus-jakarta)",
              transition: "gap 0.4s ease",
            }}
          >
            <a
              className="header-email hero-fade-out"
              href="mailto:studio@orbixa.design"
              style={{
                color: "#FFFFFF",
                fontWeight: 500,
                display: "inline-block",
                opacity: showSticky ? 0 : 1,
                width: showSticky ? 0 : "auto",
                marginRight: showSticky ? 0 : 0,
              }}
            >
              studio@orbixa.design
            </a>
            <div
              className="header-clock hero-fade-out"
              style={{
                color: "rgba(255, 255, 255, 0.7)",
                fontWeight: 500,
                opacity: showSticky ? 0 : 1,
                width: showSticky ? 0 : "auto",
              }}
            >
              AMS {time}
            </div>
            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Toggle navigation menu"
              style={{
                background: showSticky ? "#FFFFFF" : "rgba(20, 20, 20, 0.75)",
                border: showSticky ? "none" : "1px solid rgba(255, 255, 255, 0.15)",
                color: showSticky ? "#141414" : "#FFFFFF",
                padding: "8px 20px",
                borderRadius: "100px",
                cursor: "pointer",
                fontWeight: 600,
                fontSize: "0.8rem",
                transition: "all 0.4s ease",
              }}
            >
              Menu ::
            </button>
          </div>
        </header>

        {/* LAYER 1: Huge White Background Title (Behind Mannequin) */}
        <div
          className="hero-title-container"
          style={{
            position: "absolute",
            top: "43%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "100%",
            textAlign: "center",
            pointerEvents: "none",
            zIndex: 8,
          }}
        >
          <motion.h1
            style={{
              fontFamily: "var(--font-syne)",
              fontSize: "15vw",
              fontWeight: 700,
              color: "#FFFFFF",
              letterSpacing: "-0.05em",
              lineHeight: 0.8,
              scale: textScale,
              y: yText,
            }}
          >
            ORBIXA
          </motion.h1>
        </div>

        {/* LAYER 2: Transparent Mannequin Cutout (Centered & Layered Above Title) */}
        <div
          className="hero-mannequin-container"
          style={{
            position: "absolute",
            bottom: 0,
            left: "50%",
            transform: "translateX(-50%)",
            width: "100%",
            height: "90%",
            zIndex: 9,
            pointerEvents: "none",
            display: "flex",
            justifyContent: "center",
            alignItems: "end",
          }}
        >

          {/* Desktop Only: Parallax & Mouse movement LCP Image */}
          <motion.div
            className="hero-mannequin-anim"
            style={{
              position: "relative",
              width: "100%",
              height: "100%",
              y: yMannequin,
            }}
          >
            <motion.div
              className="hero-mannequin-parallax"
              style={{
                position: "absolute",
                inset: 0,
                x: mousePos.x * -20,
                y: mousePos.y * -20,
              }}
            >
              <Image
                src={heroMannequin}
                alt="ORBIXA Spatial Mannequin Cutout"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{
                  objectFit: "contain",
                  objectPosition: "center center",
                  position: "absolute",
                  inset: 0,
                }}
                preload
                placeholder="blur"
              />
            </motion.div>
          </motion.div>
        </div>

        {/* LAYER 3: Interactive Foreground Interface Controls */}

        {/* Left Side Content Column */}
        <div
          className="hero-left-col"
          style={{
            position: "absolute",
            left: "40px",
            top: "52%",
            transform: "translateY(-50%)",
            display: "flex",
            flexDirection: "column",
            gap: "24px",
            zIndex: 20,
          }}
        >
          {/* Subtitle labels */}
          <div
            style={{
              fontSize: "0.85rem",
              fontWeight: 500,
              color: "#171717",
              lineHeight: 1.6,
              fontFamily: "var(--font-plus-jakarta)",
            }}
          >
            <p>Spatial Web Studio</p>
            <p>3D Digital Architects</p>
            <p>Interactive Experience</p>
          </div>

          {/* Action buttons */}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", alignItems: "flex-start" }}>
            {/* View My Works (Dark grey bordered pill) */}
            <button
              onClick={() => scrollToSection("works")}
              className="hero-btn-works"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "12px",
                padding: "14px 28px",
                borderRadius: "100px",
                backgroundColor: "rgba(25, 25, 25, 0.4)",
                border: "1px solid rgba(255, 255, 255, 0.15)",
                color: "#FFFFFF",
                fontWeight: 600,
                fontSize: "0.85rem",
                cursor: "pointer",
              }}
            >
              View My Works
              <span
                style={{
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  backgroundColor: "#FFFFFF",
                }}
              ></span>
            </button>

            {/* Connect Us (White pill, black arrow) */}
            <button
              onClick={() => scrollToSection("contact")}
              className="hero-btn-connect"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "16px",
                padding: "8px 8px 8px 24px",
                borderRadius: "100px",
                backgroundColor: "#FFFFFF",
                border: "none",
                color: "#171717",
                fontWeight: 600,
                fontSize: "0.85rem",
                cursor: "pointer",
              }}
            >
              Connect Us
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  backgroundColor: "#171717",
                  color: "#FFFFFF",
                }}
                className="flex-center"
              >
                <ArrowRight size={16} />
              </div>
            </button>
          </div>
        </div>

        {/* Right Side Content Column */}
        <div
          className="hero-right-col"
          style={{
            position: "absolute",
            right: "40px",
            top: "52%",
            transform: "translateY(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            gap: "24px",
            zIndex: 20,
          }}
        >
          {/* Status Label */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontSize: "0.75rem",
              fontWeight: 600,
              color: "#171717",
            }}
          >
            <span
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                backgroundColor: "#00E676", // Neon Green
              }}
            ></span>
            AVAILABLE FOR WORK
            <span style={{ marginLeft: "12px", color: "#171717" }}>© 2026</span>
          </div>

          {/* Card 1: 400+ Trusted Partner (White) */}
          <div
            className="hero-card"
            style={{
              backgroundColor: "#FFFFFF",
              color: "#171717",
              borderRadius: "20px",
              padding: "24px",
              width: "280px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
            }}
          >
            <p style={{ fontSize: "1.8rem", fontWeight: 700, margin: 0 }}>400+</p>
            <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginBottom: "16px" }}>
              Trusted Partner
            </p>
            {/* Logos list */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                opacity: 0.6,
                fontSize: "0.75rem",
                fontWeight: 700,
                marginBottom: "20px",
              }}
            >
              <span>Theo</span>
              <span>hues</span>
              <span>Crona</span>
              <span>cora</span>
            </div>
            {/* Book a call button */}
            <button
              onClick={() => scrollToSection("contact")}
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "100px",
                backgroundColor: "#171717",
                color: "#FFFFFF",
                border: "none",
                fontWeight: 600,
                fontSize: "0.8rem",
                cursor: "pointer",
              }}
            >
              Book a call
            </button>
          </div>

          {/* Card 2: 230+ Projects (Glass) */}
          <div
            className="hero-card"
            style={{
              backgroundColor: "rgba(20, 20, 20, 0.75)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              color: "#FFFFFF",
              borderRadius: "20px",
              padding: "20px",
              width: "280px",
              display: "flex",
              gap: "16px",
              alignItems: "center",
              boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
            }}
          >
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: "1.8rem", fontWeight: 700, margin: 0 }}>230+</p>
              <p style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.7)" }}>
                Projects successfully launched worldwide
              </p>
            </div>
            <div
              style={{
                position: "relative",
                width: "65px",
                height: "65px",
                borderRadius: "12px",
                overflow: "hidden",
                border: "1px solid rgba(255,255,255,0.15)",
              }}
            >
              <Image
                src="/images/hero_globe_clean.webp"
                alt="Project detail thumbnail"
                fill
                sizes="65px"
                style={{ objectFit: "cover" }}
              />
            </div>
          </div>
        </div>

        {/* Bottom Left: Video/Thumbnail Slider preview */}
        <div
          className="hero-bottom-left-slider"
          style={{
            position: "absolute",
            left: "40px",
            bottom: "30px",
            zIndex: 20,
            display: "flex",
            alignItems: "flex-end",
            gap: "16px",
          }}
        >
          <div
            style={{
              position: "relative",
              width: "120px",
              height: "70px",
              borderRadius: "12px",
              overflow: "hidden",
              border: "1px solid rgba(255,255,255,0.2)",
              cursor: "pointer",
            }}
          >
            <Image
              src="/images/hero_reel_clean.webp"
              alt="Video preview"
              fill
              sizes="120px"
              style={{ objectFit: "cover" }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundColor: "rgba(0,0,0,0.2)",
              }}
              className="flex-center"
            >
              <div
                style={{
                  width: "24px",
                  height: "24px",
                  borderRadius: "50%",
                  backgroundColor: "rgba(255,255,255,0.2)",
                  color: "#FFFFFF",
                }}
                className="flex-center"
              >
                <ArrowUpRight size={12} />
              </div>
            </div>
          </div>
          <div
            style={{
              fontSize: "0.75rem",
              fontWeight: 500,
              color: "#171717",
              fontFamily: "var(--font-plus-jakarta)",
            }}
          >
            <span>01</span>
            <span style={{ color: "#171717", margin: "0 4px" }}>/</span>
            <span style={{ color: "#171717" }}>03</span>
          </div>
        </div>

        {/* Bottom Center: Floating Dark Pill Status Bar */}
        <div
          className="hero-bottom-bar"
          style={{
            position: "absolute",
            bottom: "30px",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 20,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "30px",
              backgroundColor: "rgba(25, 25, 25, 0.4)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              padding: "12px 30px",
              borderRadius: "100px",
              color: "#FFFFFF",
              fontSize: "0.85rem",
              fontWeight: 500,
              fontFamily: "var(--font-plus-jakarta)",
              boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
            }}
          >
            <span>• 10+ Years Exp</span>
            <span>• Based in Amsterdam</span>
            <span
              onClick={() => scrollToSection("about")}
              style={{ cursor: "pointer", textDecoration: "underline" }}
            >
              • Scroll Down
            </span>
          </div>
        </div>
      </div>

      {/* Fullscreen Mobile Menu Overlay */}
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} onNavigate={scrollToSection} />
    </div>
  );
}
