import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "PathKeeper — Tell one person where you're walking",
  description:
    "SMS-native check-ins for UK solo hill-walkers. If you don't make it back, your contact gets an automatic alert with your last-known pin.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#F5F4EF] text-[#0B0B0B]">
        {children}
      </body>
    </html>
  );
}
