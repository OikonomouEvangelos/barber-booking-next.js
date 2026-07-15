import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SecurityShield from "./components/SecurityShield"; // Εισαγωγή του Φύλακα

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Εδώ μπορείς να αλλάξεις τον τίτλο και την περιγραφή της σελίδας σου για το SEO!
export const metadata: Metadata = {
  title: "Barber Booking",
  description: "Κάντε κράτηση για το κούρεμά σας",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="el">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* Ο φύλακας τρέχει globally σε όλο το site */}
        {/*<SecurityShield />*/}
        {children}
      </body>
    </html>
  );
}