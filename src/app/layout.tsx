import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, Outfit } from "next/font/google";
import { Atmosphere } from "@/components/Atmosphere";
import { site } from "@/config";
import "./globals.css";

const sans = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500"],
  variable: "--font-sans",
  display: "swap",
});

const name = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-name",
  display: "swap",
});

export const metadata: Metadata = {
  title: site.metaTitle,
  description: site.metaDescription,
  applicationName: "Happy Wedding",
};

export const viewport: Viewport = {
  themeColor: "#070504",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={`${sans.variable} ${name.variable}`}>
      <body>
        <a className="skip" href="#truyen">
          Tới nội dung
        </a>
        <Atmosphere />
        {children}
      </body>
    </html>
  );
}
