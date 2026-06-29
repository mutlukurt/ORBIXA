"use client";

import Image from "next/image";

export default function Partners() {
  const partners = [
    { name: "Google", slug: "google" },
    { name: "Apple", slug: "apple" },
    { name: "Spotify", slug: "spotify" },
    { name: "Figma", slug: "figma" },
    { name: "Vercel", slug: "vercel" },
    { name: "Webflow", slug: "webflow" },
    { name: "Framer", slug: "framer" },
    { name: "Dribbble", slug: "dribbble" },
  ];

  // Duplicate for seamless marquee effect
  const marqueeItems = [...partners, ...partners, ...partners];

  return (
    <section
      id="partners"
      style={{
        padding: "80px 0",
        backgroundColor: "var(--bg-light)",
        borderTop: "1px solid var(--border-light)",
        borderBottom: "1px solid var(--border-light)",
        overflow: "hidden",
      }}
    >
      <div className="container">
        {/* Section Header */}
        <div className="section-header" style={{ marginBottom: "40px" }}>
          <span className="section-num">/ 002</span>
          <span className="section-title">Trusted Partner</span>
        </div>
      </div>

      {/* Marquee Ticker */}
      <div className="marquee-container" style={{ margin: "20px 0" }}>
        <div className="marquee-content">
          {marqueeItems.map((partner, index) => (
            <div
              key={index}
              style={{
                fontFamily: "var(--font-syne)",
                fontSize: "2rem",
                fontWeight: 700,
                color: "var(--text-dark)",
                display: "flex",
                alignItems: "center",
                gap: "14px",
                whiteSpace: "nowrap",
                opacity: 0.55,
                transition: "opacity 0.3s ease",
                cursor: "default",
              }}
              className="partner-item"
            >
              <Image
                src={`https://cdn.simpleicons.org/${partner.slug}/1a1a1a`}
                alt={partner.name}
                width={32}
                height={32}
                style={{ flexShrink: 0 }}
                unoptimized
              />
              {partner.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
