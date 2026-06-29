"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      alert(`Subscribed: ${email}`);
      setEmail("");
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      id="contact"
      style={{
        padding: "120px 0 60px 0",
        backgroundColor: "var(--bg-light)",
        borderTop: "1px solid var(--border-light)",
        color: "var(--text-dark)",
      }}
    >
      <div className="container">
        {/* Top Section: Form and Vertical Links */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.2fr 1fr",
            gap: "80px",
            marginBottom: "100px",
          }}
          className="footer-top"
        >
          {/* Left: Subscription */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              justifyContent: "space-between",
            }}
          >
            <div>
              <h2
                style={{
                  fontFamily: "var(--font-syne)",
                  fontSize: "clamp(2.5rem, 4vw, 4rem)",
                  fontWeight: 700,
                  lineHeight: 1.1,
                  letterSpacing: "-0.03em",
                  color: "var(--text-dark)",
                  marginBottom: "40px",
                }}
              >
                Let’s create something meaningful together!
              </h2>

              {/* Form */}
              <form
                onSubmit={handleSubscribe}
                style={{
                  position: "relative",
                  width: "100%",
                  maxWidth: "500px",
                  marginBottom: "20px",
                }}
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter Your Email"
                  required
                  aria-label="Email address"
                  className="input-field"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  style={{
                    position: "absolute",
                    right: "0",
                    bottom: "12px",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: "var(--text-dark)",
                    width: "28px",
                    height: "28px",
                  }}
                  className="flex-center"
                >
                  <ArrowRight size={28} />
                </button>
              </form>

              <span
                style={{
                  fontSize: "0.75rem",
                  color: "var(--text-muted)",
                }}
              >
                By subscribing, you accept our{" "}
                <span style={{ textDecoration: "underline", cursor: "pointer" }}>
                  Privacy & Policies
                </span>
              </span>
            </div>
          </div>

          {/* Right: Large Vertical Menu Links */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              borderTop: "1px solid var(--border-light)",
            }}
            className="footer-menu"
          >
            {[
              { num: "001", label: "Home", id: "hero" },
              { num: "002", label: "Studio", id: "about" },
              { num: "003", label: "Work", id: "works" },
              { num: "004", label: "Contact Us", id: "contact" },
            ].map((link, idx) => (
              <motion.div
                key={idx}
                onClick={() => scrollToSection(link.id)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "30px 24px",
                  borderBottom: "1px solid var(--border-light)",
                  cursor: "pointer",
                  fontFamily: "var(--font-syne)",
                  fontSize: "2.25rem",
                  fontWeight: 700,
                  color: "var(--text-dark)",
                  position: "relative",
                  overflow: "hidden",
                }}
                whileHover="hover"
              >
                {/* Background block animation on hover */}
                <motion.div
                  style={{
                    position: "absolute",
                    inset: 0,
                    backgroundColor: "var(--bg-primary)", // Graphite grey
                    zIndex: 1,
                    originX: 0,
                  }}
                  initial={{ scaleX: 0 }}
                  variants={{
                    hover: { scaleX: 1 },
                  }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                />

                {/* Text Content */}
                <span
                  style={{
                    position: "relative",
                    zIndex: 2,
                    display: "flex",
                    alignItems: "center",
                    width: "100%",
                  }}
                >
                  <motion.span
                    style={{
                      fontFamily: "var(--font-plus-jakarta)",
                      fontSize: "0.9rem",
                      fontWeight: 600,
                      color: "var(--text-muted)",
                      marginRight: "30px",
                    }}
                    variants={{
                      hover: { color: "var(--text-light)" },
                    }}
                  >
                    / {link.num}
                  </motion.span>
                  <motion.span
                    variants={{
                      hover: { color: "var(--text-white)", x: 10 },
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {link.label}
                  </motion.span>
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Metadata Section */}
        <div
          style={{
            borderTop: "1px solid var(--border-light)",
            paddingTop: "40px",
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: "40px",
          }}
          className="footer-bottom"
        >
          {/* Contact */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <span style={{ fontSize: "0.8rem", color: "var(--text-muted)", fontWeight: 600, textTransform: "uppercase" }}>
              / 001 Contact
            </span>
            <a
              href="mailto:studio@orbixa.design"
              style={{
                fontFamily: "var(--font-syne)",
                fontSize: "1.25rem",
                fontWeight: 700,
                color: "var(--text-dark)",
              }}
            >
              studio@orbixa.design
            </a>
          </div>

          {/* Connect */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <span style={{ fontSize: "0.8rem", color: "var(--text-muted)", fontWeight: 600, textTransform: "uppercase" }}>
              / 002 Connect
            </span>
            <div style={{ display: "flex", gap: "24px" }}>
              {["LinkedIn", "Dribbble", "Behance"].map((soc) => (
                <a
                  key={soc}
                  href={`https://${soc.toLowerCase()}.com`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontSize: "0.95rem",
                    fontWeight: 600,
                    textDecoration: "underline",
                    color: "var(--text-dark)",
                  }}
                >
                  {soc}
                </a>
              ))}
            </div>
          </div>

          {/* Others */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px", alignItems: "flex-end" }} className="footer-copyright">
            <span style={{ fontSize: "0.8rem", color: "var(--text-muted)", fontWeight: 600, textTransform: "uppercase" }}>
              / 003 Others
            </span>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "8px", fontSize: "0.9rem" }}>
              <span style={{ textDecoration: "underline", cursor: "pointer" }}>Privacy Policy</span>
              <span style={{ color: "var(--text-muted)" }}>© 2026 Copyright ORBIXA</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
