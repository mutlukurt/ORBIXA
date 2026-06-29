"use client";

import dynamic from "next/dynamic";
import Hero from "@/components/Hero"; // Static for instant LCP
import About from "@/components/About"; // Static for instant FCP
import Partners from "@/components/Partners"; // Static to avoid shift

const Works = dynamic(() => import("@/components/Works"), { ssr: false });
const Workflow = dynamic(() => import("@/components/Workflow"), { ssr: false });
const Services = dynamic(() => import("@/components/Services"), { ssr: false });
const WhyChooseUs = dynamic(() => import("@/components/WhyChooseUs"), { ssr: false });
const Achievements = dynamic(() => import("@/components/Achievements"), { ssr: false });
const Testimonials = dynamic(() => import("@/components/Testimonials"), { ssr: false });
const Pricing = dynamic(() => import("@/components/Pricing"), { ssr: false });
const FAQ = dynamic(() => import("@/components/FAQ"), { ssr: false });
const Blog = dynamic(() => import("@/components/Blog"), { ssr: false });
const Footer = dynamic(() => import("@/components/Footer"), { ssr: false });
const FloatingControls = dynamic(() => import("@/components/FloatingControls"), { ssr: false });

export default function Home() {
  return (
    <main style={{ position: "relative", width: "100%", overflowX: "hidden" }}>
      {/* Floating social controls on the right */}
      <FloatingControls />

      {/* Landing Page Sections */}
      <div id="hero">
        <Hero />
      </div>
      <About />
      <Partners />
      <Works />
      <Workflow />
      <Services />
      <WhyChooseUs />
      <Achievements />
      <Testimonials />
      <Pricing />
      <FAQ />
      <Blog />
      <Footer />
    </main>
  );
}
