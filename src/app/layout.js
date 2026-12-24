// src/app/layout.js
import Navbar from "@/components/Navbar";
import "./globals.css";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import { Manrope } from "next/font/google";
import { SITE_URL } from "@/lib/seo";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });


export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Axiowntech",
  description: "We build digital experiences for ambitious teams.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={manrope.variable}>
      <body>
        <SmoothScroll />
        
        <Navbar/>
        {children}
        <Footer/>
        
        </body>
    </html>
  );
}