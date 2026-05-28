import type { Metadata } from "next";
import { Baloo_2, DM_Sans } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const baloo = Baloo_2({
  variable: "--font-baloo",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Learning Tree Academy | Montessori Daycare in Sunland, CA",
  description:
    "Learning Tree Academy — a warm Montessori-inspired daycare in Sunland-Tujunga. Play-based learning, early childhood development, and safe daily care. Now enrolling!",
  keywords: [
    "Montessori daycare Sunland CA",
    "Learning Tree Academy",
    "child care Tujunga",
    "Armenian speaking daycare",
    "preschool Sunland",
    "Montessori education Los Angeles",
    "early childhood development",
    "now enrolling daycare",
  ],
  openGraph: {
    title: "Learning Tree Academy | Montessori Daycare in Sunland, CA",
    description:
      "Let's Play, Learn & Grow Together — Montessori education in Sunland-Tujunga. Now enrolling!",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${baloo.variable} ${dmSans.variable}`}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
