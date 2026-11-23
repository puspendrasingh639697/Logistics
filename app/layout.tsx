// File: app/layout.tsx

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer"; // Footer import kiya

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Continental Freight",
  description: "Best Freight and Logistics Services",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        <main className="min-h-[80vh]">{children}</main>
        <Footer /> {/* Footer yahan add kiya */}
      </body>
    </html>
  );
}