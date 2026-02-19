import type { Metadata } from "next";
import { Inter, Playfair_Display, Courier_Prime, Anton } from "next/font/google"; // Import requested fonts
import "./globals.css";

// Configure fonts with variable properties for Tailwind usage
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const courier = Courier_Prime({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-courier",
  display: "swap",
});

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

export const metadata: Metadata = {
  title: "EL ORDEN | SISTEMA DE CONTROL",
  description: "Mantente visible. Sonríe en público. El silencio es complicidad.",
};

import { Providers } from "./providers";
import { SignalStatic } from "@/components/SignalStatic";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${inter.variable} ${playfair.variable} ${courier.variable} ${anton.variable} antialiased bg-orden-bg text-orden-text overflow-x-hidden transition-colors duration-500`}
      >
        <Providers>
          <SignalStatic />
          {children}
        </Providers>
      </body>
    </html>
  );
}
