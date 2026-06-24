import type { Metadata } from "next";
import "./globals.css";
import { Inter } from "next/font/google";
import { cn } from "@/lib/utils";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: "Placement Cell - Government Model Engineering College  ",
  description: "Official placement portal for the college",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("h-full antialiased", "font-sans", inter.variable)} suppressHydrationWarning>
      <head>
        <link href="https://fonts.cdnfonts.com/css/google-sans" rel="stylesheet" />
        <link href="https://cdn.jsdelivr.net/npm/@qpokychuk/gilroy@1.0.2/index.min.css" rel="stylesheet" />
      </head>
      <body className="min-h-full flex-col bg-white font-sans flex">
        {children}
      </body>
    </html>
  );
}
