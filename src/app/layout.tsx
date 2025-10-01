import type { Metadata } from "next";
// import { Geist, Geist_Mono } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
const inter = Inter({ subsets: ["latin"] });



export const metadata: Metadata = {
  title: "Jai Shree Packers & Movers | Best Packing & Moving Services in India",
  description:
    "Jai Shree Packers & Movers offers trusted home shifting, office relocation, and vehicle transport across India. Affordable, safe & reliable moving services with expert packers.",
  keywords: "Jai Shree Packers and Movers, packers and movers India, house shifting services, office relocation, car transport, moving company, local movers, long distance movers, professional packers"

};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
      className={inter.className}
      >
        {children}
      </body>
    </html>
  );
}
