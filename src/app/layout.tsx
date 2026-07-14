import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rtconsulting.example"),
  title: "RT Consulting — Your Agency's Operating Brain, built in 14 days",
  description:
    "We turn a marketing agency's scattered client knowledge, SOPs and account info into one searchable brain — so new hires ramp in days, delivery never slips, and the business runs without living in your head. Pay only when your team is using it.",
  keywords: [
    "marketing agency operations",
    "second brain",
    "agency SOPs",
    "Notion for agencies",
    "knowledge management",
    "agency onboarding",
  ],
  openGraph: {
    title: "RT Consulting — Your Agency's Operating Brain",
    description:
      "One searchable brain for every client account, SOP and playbook. Built in 14 days. Pay only when your team is using it.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
