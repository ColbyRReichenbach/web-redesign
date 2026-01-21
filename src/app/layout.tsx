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
  title: "Zenoti Webstore Clone",
  description: "Clone of Massage Heights Zenoti Webstore",
  icons: {
    icon: 'https://www.massageheights.com/favicon.ico',
  },
};

import { Footer } from "@/components/organisms/Footer";
import { QuietLuxuryLayout } from "@/components/templates/QuietLuxuryLayout";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <LocationProvider>
          <CartProvider>
            <QuietLuxuryLayout>
              <Header />
              <CartDrawer />
              {children}
            </QuietLuxuryLayout>
            <Footer />
          </CartProvider>
        </LocationProvider>
      </body>
    </html>
  );
}
