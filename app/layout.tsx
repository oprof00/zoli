import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Toaster } from 'react-hot-toast';
import Header from "@/components/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dr. Molnár Zoltán",
  description: "Dr. Molnár Zoltán - vegyészmérnök",
  applicationName: "Dr. Molnár Zoltán - vegyészmérnök",
};


export default function RootLayout({
  

  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="hu"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      
      <body className=" flex flex-col">
        <Navbar />
        <Header />
        {children}
        <Toaster position="bottom-right" reverseOrder={false} />

        <Footer />
        </body>
    </html>
  );
}
