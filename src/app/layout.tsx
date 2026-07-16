import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Providers } from "@/components/layout/providers";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { Spotlight } from "@/components/motion/spotlight";
import { Particles } from "@/components/motion/particles";
import { createMetadata } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = createMetadata();

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${GeistSans.variable} ${GeistMono.variable}`}>
        <Providers>
          <Particles />
          <ScrollProgress />
          <Spotlight />
          <Navbar />
          <main className="relative z-10 min-h-screen">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
