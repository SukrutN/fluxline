import type { Metadata } from "next";
import { Inter, Archivo, JetBrains_Mono, Pixelify_Sans } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Chrome from "@/components/Chrome";
import { silkscreenRaster } from "@/lib/fonts";

// Open faces throughout; none licensed, none bundled: Inter (text),
// Archivo (display), JetBrains Mono (code), Silkscreen and Pixelify Sans
// (raster).
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

const pixelify = Pixelify_Sans({
  variable: "--font-pixelify",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Fluxline",
  applicationName: "Fluxline",
  description:
    "Fluxline is a warehouse sorting line: a live browser simulation plus a PLC program that sorts boxes by height, metal, and weight.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${archivo.variable} ${mono.variable} ${silkscreenRaster.variable} ${pixelify.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <SmoothScroll>
          <div className="preloader" aria-hidden="true">
            <span className={`fluxline-wordmark ${silkscreenRaster.className}`}>
              FLUXLINE
            </span>
          </div>
          <div className="crt-sweep" aria-hidden="true" />
          <Chrome />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
