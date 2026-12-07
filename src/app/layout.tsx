import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingContactBar } from "@/components/WhatsAppButton";
import { JsonLd } from "@/components/SEO/JsonLd";
import { defaultMetadata } from "@/lib/seo";

const inter = Inter({ subsets: ["latin"] });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#b91c1c",
};

export const metadata: Metadata = defaultMetadata;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-[#fffdf8] text-slate-900 antialiased`}>
        <JsonLd />
        <Suspense fallback={<div className="h-[92px]" aria-hidden="true" />}><Header /></Suspense>
        <main>{children}</main>
        <Footer />
        <FloatingContactBar />
      </body>
    </html>
  );
}