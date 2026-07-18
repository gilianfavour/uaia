import type { Metadata } from "next";
import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Uganda Association for Impact Assessment",
  description: "A premium static prototype for public and member-facing impact assessment experiences.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen bg-white">
          <Navbar />
          <main className="min-h-screen bg-white">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
