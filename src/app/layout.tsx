import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const syne = localFont({
  src: [
    {
      path: "./fonts/Syne-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/Syne-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-syne",
  display: "swap",
});

const plusJakartaSans = localFont({
  src: [
    {
      path: "./fonts/PlusJakartaSans-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/PlusJakartaSans-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/PlusJakartaSans-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "ORBIXA — Immersive Spatial Design & Digital Architectures Studio",
  description:
    "ORBIXA is a premium spatial web design and digital architectures studio crafting high-end interactive portfolios, virtual exhibitions, 3D experience systems, and bespoke digital branding.",
  keywords: [
    "Spatial Web Design",
    "Immersive 3D Portfolios",
    "Framer Motion Parallax",
    "Creative Digital Agency",
    "Virtual Exhibition",
    "Next.js Portfolio",
  ],
  authors: [{ name: "ORBIXA" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${syne.variable} ${plusJakartaSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}

