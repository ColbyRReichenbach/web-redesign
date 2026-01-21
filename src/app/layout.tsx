import type { Metadata } from "next";
import { Geist, Geist_Mono, Work_Sans } from "next/font/google";
import { Header } from "@/components/organisms/Header"; // [NEW]
import "./globals.css";

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Zenoti Webstore Clone",
  description: "Clone of Massage Heights Zenoti Webstore",
  icons: {
    icon: 'https://www.massageheights.com/favicon.ico',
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
        className={`${workSans.variable} ${geistSans.variable} ${geistMono.variable} antialiased font-sans`}
      >
        <Header /> {/* [NEW] Global Header */}
        {children}
      </body>
    </html>
  );
}
