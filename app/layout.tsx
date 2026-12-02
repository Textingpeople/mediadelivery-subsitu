import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Subsitu | Employee Recognition & Engagement",
  description: "Subsitu helps employers recognize their people every day — peer shoutouts, milestone celebrations, badges and engagement insights in one simple platform.",
  keywords: "employee recognition, peer shoutouts, employee engagement, workplace culture, work anniversaries, HR software",
  openGraph: {
    title: "Subsitu | Employee Recognition & Engagement",
    description: "Subsitu helps employers recognize their people every day — peer shoutouts, milestone celebrations, badges and engagement insights in one simple platform.",
    url: "https://subsitu.com",
    siteName: "Subsitu",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
