import type { Metadata } from "next";
import { Sometype_Mono } from "next/font/google";
import "./globals.css";

//components
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const sometypeMono = Sometype_Mono({
  variable: "--font-sometype-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ig Gallery",
  description: "Test gallery app using Next.js and Instagram Private API",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${sometypeMono.variable} antialiased`}>
        <Header />
        <div className="w-[1440px] h-full bg-white mx-auto">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
