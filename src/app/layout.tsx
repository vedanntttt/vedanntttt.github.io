import type { Metadata, Viewport } from "next";
import { Caveat, Outfit, Yatra_One } from "next/font/google";
import "./globals.css";

// Outfit for the interface, Caveat for the one hand-drawn word, Yatra One (after hand-painted
// Mumbai railway signs) only on the roadside milestones.
const outfit = Outfit({ subsets: ["latin"], variable: "--font-ui", display: "swap" });
const caveat = Caveat({ subsets: ["latin"], weight: "700", variable: "--font-hand", display: "swap" });
const yatra = Yatra_One({ subsets: ["latin", "devanagari"], weight: "400", variable: "--font-yatra", display: "swap" });

const title = "Portfolio | Vedant Yadav";
const description =
  "Developer with a product brain. I start from the user's problem and build the answer end to end. AI & Data Science at VIIT Pune, graduating 2027.";

export const metadata: Metadata = {
  title,
  description,
  icons: { icon: "/icon.svg" },
  openGraph: { title, description, type: "website", siteName: "Portfolio | Vedant Yadav", url: "https://vedanntttt.github.io" },
};
export const viewport: Viewport = { themeColor: "#f7f6f2", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${caveat.variable} ${yatra.variable}`}>
      <body>
        <a className="skip" href="#work">Skip to work</a>
        {children}
      </body>
    </html>
  );
}
