import type { Metadata } from "next";
import { DM_Sans, DM_Serif_Display, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { BookingProvider } from "@/components/BookingContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppDrawer } from "@/components/WhatsAppDrawer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
});

const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-dm-serif",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "Kronos Autohaus | Precision Luxury Car Service Center Colombo",
  description:
    "Colombo's private automotive engineering atelier for luxury European vehicles, hybrids, and EVs. Mechanical repairs, diagnostics, paint restoration, detailing & 24/7 recovery. WhatsApp 076 777 3029.",
  keywords: [
    "car service center Colombo",
    "luxury car service Sri Lanka",
    "EV diagnostics Colombo",
    "hybrid battery service",
    "ceramic coating Sri Lanka",
    "Kronos Autohaus",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${dmSerif.variable} ${spaceGrotesk.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#f6f5f1] font-sans text-[#121216] antialiased selection:bg-[#c81e27] selection:text-white">
        <BookingProvider>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <WhatsAppDrawer />
          <FloatingWhatsApp />
        </BookingProvider>
      </body>
    </html>
  );
}
