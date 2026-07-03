// src/app/layout.js
import Navbar from "@/components/Navbar";
import "./globals.css";
import Footer from "@/components/Footer";


export const metadata = {
  title: "Axiowntech",
  description: "We build digital experiences for ambitious teams.",
    icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en " >
      <body>
        
        <Navbar/>
        {children}
        <Footer/>
        
        </body>
    </html>
  );
}