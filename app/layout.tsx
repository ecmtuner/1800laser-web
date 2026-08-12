import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "1800Laser — Graffiti Gone. In One Pass.",
  description:
    "Professional laser graffiti removal for commercial buildings, transit infrastructure, municipal properties, and industrial facilities. No chemicals. No surface damage. NYC metro area and nationwide franchise.",
  keywords: [
    "laser graffiti removal",
    "graffiti removal NYC",
    "graffiti removal NJ",
    "professional graffiti removal",
    "commercial graffiti removal",
    "municipal graffiti removal",
    "1800Laser",
    "laser cleaning",
    "eco-friendly graffiti removal",
  ],
  authors: [{ name: "1800Laser" }],
  openGraph: {
    title: "1800Laser — Graffiti Gone. In One Pass.",
    description:
      "Professional laser graffiti removal. No chemicals. No damage. Complete removal in one pass.",
    url: "https://1800laser.com",
    siteName: "1800Laser",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "1800Laser — Graffiti Gone. In One Pass.",
    description:
      "Professional laser graffiti removal. No chemicals. No damage. Complete removal in one pass.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-text-primary flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
