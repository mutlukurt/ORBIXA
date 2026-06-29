"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

export default function FAQ() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const faqs = [
    {
      num: "001",
      question: "How does the process work?",
      answer: "We follow a structured process to ensure clarity and efficiency. From strategy and design to development and launch, every step is carefully planned to meet your goals.",
    },
    {
      num: "002",
      question: "How long does a project take?",
      answer: "Typically, projects take between 4 to 8 weeks depending on the scope complexity, feedback cycles, and special 3D custom requirements.",
    },
    {
      num: "003",
      question: "Can I request custom features?",
      answer: "Absolutely. We specialize in advanced React features, Three.js/WebGL spatial interactions, custom layouts, and bespoke digital branding configurations.",
    },
    {
      num: "004",
      question: "Do you offer ongoing support?",
      answer: "Yes. We offer post-launch maintenance, analytics tracking setup, SEO optimization, and recurring updates to ensure your spatial platform scales with your business.",
    },
    {
      num: "005",
      question: "How does pricing work?",
      answer: "We operate on a monthly flat-rate model for continuous project iterations, or fixed-price quotes for discrete architectural web scopes.",
    },
    {
      num: "006",
      question: "How do I get started?",
      answer: "Simply use the 'Start a Project' buttons to fill in details, or email us directly at studio@orbixa.design. We will respond within 24 hours.",
    },
  ];

  return (
    <section
      id="faq"
      style={{
        padding: "120px 0",
        backgroundColor: "var(--bg-light)",
        borderTop: "1px solid var(--border-light)",
      }}
    >
      <div className="container" style={{ maxWidth: "1000px" }}>
        {/* Section Header */}
        <div className="section-header" style={{ marginBottom: "80px" }}>
          <span className="section-num">/ 010</span>
          <span className="section-title">Frequently Asked Questions</span>
        </div>

        {/* FAQ Accordion List */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          {faqs.map((faq, index) => {
            const isOpen = activeFaq === index;
            return (
              <div
                key={index}
                onClick={() => setActiveFaq(isOpen ? null : index)}
                style={{
                  borderTop: "1px solid var(--border-light)",
                  borderBottom: index === faqs.length - 1 ? "1px solid var(--border-light)" : "none",
                  padding: "30px 0",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
                className="faq-row"
              >
                {/* Header Row */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <span
                      style={{
                        fontSize: "0.85rem",
                        color: "var(--text-muted)",
                        fontWeight: 600,
                        marginRight: "30px",
                      }}
                    >
                      / {faq.num}
                    </span>
                    <h3
                      style={{
                        fontFamily: "var(--font-syne)",
                        fontSize: "1.35rem",
                        fontWeight: 700,
                        color: "var(--text-dark)",
                      }}
                    >
                      {faq.question}
                    </h3>
                  </div>
                  <div>
                    {isOpen ? (
                      <Minus size={20} color="var(--text-dark)" />
                    ) : (
                      <Plus size={20} color="var(--text-muted)" />
                    )}
                  </div>
                </div>

                {/* Expanded Answer */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      style={{ overflow: "hidden" }}
                    >
                      <p
                        style={{
                          fontSize: "1rem",
                          color: "var(--text-muted)",
                          paddingTop: "20px",
                          paddingLeft: "70px",
                          lineHeight: 1.6,
                          maxWidth: "750px",
                        }}
                      >
                        {faq.answer}
                      </p>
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
