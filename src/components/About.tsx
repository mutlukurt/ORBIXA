"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

// Count Up Animation helper component
function Counter({ value, duration = 2 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: "some" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      if (start === end) return;

      const totalMiliseconds = duration * 1000;
      const incrementTime = Math.max(Math.floor(totalMiliseconds / end), 20);
      
      const timer = setInterval(() => {
        start += 1;
        setCount(start);
        if (start === end) clearInterval(timer);
      }, incrementTime);

      return () => clearInterval(timer);
    }
  }, [isInView, value, duration]);

  return <span ref={ref} style={{ display: "inline-block" }}>{count}</span>;
}

export default function About() {
  const textRef = useRef(null);
  const textInView = useInView(textRef, { once: true, margin: "-100px" });

  const statement =
    "Got a wild idea? We're the ones to bring it to life. Our passion lies in taking your vision and crafting it into a beautiful, tangible product that captivates and delights.";

  // Split words for text reveal effect
  const words = statement.split(" ");

  return (
    <section
      id="about"
      style={{
        padding: "120px 0",
        backgroundColor: "var(--bg-light)",
        color: "var(--text-dark)",
      }}
    >
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-num">/ 001</span>
          <span className="section-title">About Us</span>
        </div>

        {/* Statement Text Reveal */}
        <div
          ref={textRef}
          style={{
            maxWidth: "950px",
            marginBottom: "80px",
            lineHeight: 1.25,
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-syne)",
              fontSize: "clamp(2rem, 4.5vw, 4.5rem)",
              fontWeight: 700,
              letterSpacing: "-0.03em",
            }}
          >
            {words.map((word, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0.55, y: 5 }}
                animate={textInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.5,
                  delay: index * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{ display: "inline-block", marginRight: "12px" }}
              >
                {word}
              </motion.span>
            ))}
          </p>
        </div>

        {/* Statistics Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "50px",
            borderTop: "1px solid var(--border-light)",
            paddingTop: "60px",
            marginTop: "60px",
          }}
        >
          {[
            {
              num: 6,
              prefix: "0",
              suffix: "",
              label: "Year",
              desc: "In the digital design industry",
            },
            {
              num: 17,
              prefix: "",
              suffix: "",
              label: "Country",
              desc: "Work across around the world",
            },
            {
              num: 78,
              prefix: "",
              suffix: "+",
              label: "Project",
              desc: "With satisfaction from customer",
            },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
              style={{
                display: "flex",
                flexDirection: "column",
                borderLeft: "1px solid var(--border-light)",
                paddingLeft: "30px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  fontFamily: "var(--font-syne)",
                  fontSize: "5.5rem",
                  fontWeight: 700,
                  lineHeight: 1,
                  marginBottom: "10px",
                  color: "var(--text-dark)",
                }}
              >
                <span style={{ fontSize: "3rem", marginRight: "5px" }}>{stat.prefix}</span>
                <Counter value={stat.num} />
                <span>{stat.suffix}</span>
              </div>
              <div
                style={{
                  fontFamily: "var(--font-plus-jakarta)",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  color: "var(--text-muted)",
                  marginBottom: "8px",
                }}
              >
                / {stat.label}
              </div>
              <p style={{ fontSize: "1rem", color: "var(--text-dark)" }}>
                {stat.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
