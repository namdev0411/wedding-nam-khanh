import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, Instrument_Serif, Newsreader } from "next/font/google";
import { site } from "@/config";
import "./globals.css";

const sans = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500"],
  variable: "--font-sans",
  display: "swap",
});

const display = Newsreader({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const name = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-name",
  display: "swap",
});

export const metadata: Metadata = {
  title: site.metaTitle,
  description: site.metaDescription,
  applicationName: "Happy Wedding",
};

export const viewport: Viewport = {
  themeColor: "#0c0907",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={`${sans.variable} ${display.variable} ${name.variable}`}>
      <body
        style={{
          fontFamily: "var(--font-sans), system-ui, sans-serif",
        }}
      >
        <a className="skip" href="#truyen">
          Tới nội dung
        </a>
        <div className="grain" aria-hidden="true" />
        <div className="paper" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
