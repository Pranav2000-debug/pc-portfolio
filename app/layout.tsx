import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Providers from "@/components/providers/Providers";
import GridFrame from "@/components/shared/GridFrame";
import Cursor from "@/components/shared/Cursor";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const spaceGrotesk = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"] });
const jetbrainsMono = JetBrains_Mono({ variable: "--font-jetbrains-mono", subsets: ["latin"] });

const title = "Pranav Chandra | Full-stack & platform engineer";
const description =
  "Full-stack and platform engineer. I build the layer where products meet their services: frontend architecture, typed API contracts, and Node and Python services, from system design to production.";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["Software Engineer", "AI products", "TypeScript", "React", "Next.js", "Node.js", "Python"],
  authors: [{ name: "Pranav Chandra" }],
  openGraph: { title, description, type: "website" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased bg-background text-foreground`}
      >
        <Providers>
          <a
            href="#main"
            className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-3 focus-visible:left-3 focus-visible:z-[60] focus-visible:rounded-md focus-visible:bg-background focus-visible:px-4 focus-visible:py-2 focus-visible:text-foreground focus-ring"
          >
            Skip to content
          </a>
          <GridFrame />
          <Cursor />
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
