import { Silkscreen } from "next/font/google";

/** Silkscreen raster — one loader for wordmark + --font-silkscreen (OEE, etc.). */
export const silkscreenRaster = Silkscreen({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-silkscreen",
});