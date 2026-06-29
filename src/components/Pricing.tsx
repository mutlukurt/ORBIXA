"use client";

import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";

export default function Pricing() {
  const plans = [
    {
      name: "Single Project",
      desc: "Perfect for single landing pages or simple portfolios.",
      price: "$3,900",
      period: "/per month",
      popular: false,
      features: [
        "Wireframe assistance optional",
        "Design in Figma or Framer",
        "Flexible remote delivery",
        "Detailed iteration & review flow",
        "Weekday-only execution",
      ],
    },
    {
      name: "Multi Project",
      desc: "For dynamic multi-page spatial applications.",
      price: "$5,900",
      period: "/per month",
      popular: true,
      features: [
        "Wireframe assistance optional",
        "Design in Figma or Framer",
        "Flexible remote delivery",
        "Detailed iteration & review flow",
        "Weekday-only execution",
        "Multi-page spatial layouts",
        "Dynamic custom 3D web logic",
        "High-performance audits",
      ],
    },
  ];

  return (
    <section
      id="pricing"
      style={{
        padding: "120px 0",
        backgroundColor: "var(--bg-light)",
        borderTop: "1px solid var(--border-light)",
      }}
    >
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-num">/ 009</span>
          <span className="section-title">Pricing Plan</span>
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
            Choose Your Option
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

        {/* Pricing Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "30px",
            maxWidth: "1000px",
            margin: "0 auto",
          }}
        >
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
              style={{
                backgroundColor: plan.popular ? "var(--bg-primary)" : "var(--bg-light-alt)",
                color: plan.popular ? "var(--text-light)" : "var(--text-dark)",
                border: "1px solid rgba(0, 0, 0, 0.04)",
                borderRadius: "24px",
                padding: "40px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                minHeight: "600px",
                position: "relative",
                boxShadow: plan.popular
                  ? "0 20px 40px rgba(0,0,0,0.15)"
                  : "0 10px 30px rgba(0,0,0,0.03)",
              }}
              whileHover={{ y: -8 }}
            >
              {plan.popular && (
                <span
                  style={{
                    position: "absolute",
                    top: "30px",
                    right: "30px",
                    padding: "6px 14px",
                    borderRadius: "100px",
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    color: "var(--text-white)",
                    border: "1px solid rgba(255,255,255,0.15)",
                  }}
                >
                  Most Popular
                </span>
              )}

              <div>
                <h3
                  style={{
                    fontFamily: "var(--font-syne)",
                    fontSize: "1.75rem",
                    fontWeight: 700,
                    marginBottom: "10px",
                  }}
                >
                  {plan.name}
                </h3>
                <p
                  style={{
                    fontSize: "0.9rem",
                    color: plan.popular ? "var(--text-muted)" : "var(--text-muted)",
                    marginBottom: "30px",
                    maxWidth: "250px",
                  }}
                >
                  {plan.desc}
                </p>

                {/* Features Checklist */}
                <ul
                  style={{
                    listStyle: "none",
                    display: "flex",
                    flexDirection: "column",
                    gap: "16px",
                    marginBottom: "40px",
                  }}
                >
                  {plan.features.map((feature, fIdx) => (
                    <li
                      key={fIdx}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        fontSize: "0.9rem",
                      }}
                    >
                      <div
                        style={{
                          width: "20px",
                          height: "20px",
                          borderRadius: "50%",
                          backgroundColor: plan.popular
                            ? "rgba(255, 255, 255, 0.15)"
                            : "rgba(0, 0, 0, 0.05)",
                        }}
                        className="flex-center"
                      >
                        <Check size={12} />
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                {/* Price Display */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    marginBottom: "24px",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-syne)",
                      fontSize: "3.5rem",
                      fontWeight: 700,
                    }}
                  >
                    {plan.price}
                  </span>
                  <span style={{ fontSize: "0.9rem", marginLeft: "6px", color: "var(--text-muted)" }}>
                    {plan.period}
                  </span>
                </div>

                {/* Choose plan button */}
                <button
                  className={plan.popular ? "btn-dark" : "btn-primary"}
                  style={{ width: "100%", justifyContent: "space-between" }}
                >
                  Choose plan
                  <span>
                    <ArrowRight size={16} />
                  </span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
