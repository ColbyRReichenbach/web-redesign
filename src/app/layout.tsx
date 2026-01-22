import type { Metadata } from "next";
import { Geist, Geist_Mono, Work_Sans } from "next/font/google";
import { Header } from "@/components/organisms/Header"; // [NEW]
import { CartDrawer } from "@/components/organisms/CartDrawer";
import "./globals.css";
import { LocationProvider } from "@/context/LocationContext";
import { CartProvider } from "@/context/CartContext";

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
  title: "Heights Wellness - Redesign",
  description: "Redesign of Heights Wellness Retreat",
  icons: {
    icon: 'https://www.massageheights.com/favicon.ico',
  },
};

import { Footer } from "@/components/organisms/Footer";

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
        <LocationProvider>
          <CartProvider>
            <Header /> {/* [NEW] Global Header */}
            <CartDrawer />
            {children}
            <Footer />
          </CartProvider>
        </LocationProvider>
      </body>
    </html>
  );
}
