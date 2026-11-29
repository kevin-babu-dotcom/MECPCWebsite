import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";
import { Geist, Geist_Mono } from "next/font/google";
import { cn } from "@/lib/utils";
import ScrollExperience from "./components/site/ScrollExperience";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const gilroy = localFont({
  variable: "--font-gilroy",
  src: [
    { path: "../public/fonts/Gilroy-Light.woff2", weight: "300", style: "normal" },
    { path: "../public/fonts/Gilroy-Regular.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/Gilroy-Medium.woff2", weight: "500", style: "normal" },
    { path: "../public/fonts/Gilroy-Bold.woff2", weight: "700", style: "normal" },
    { path: "../public/fonts/Gilroy-Heavy.woff2", weight: "900", style: "normal" },
  ],
});

const googleSans = localFont({
  variable: "--font-sans",
  src: [
    { path: "../public/fonts/GoogleSans_17pt-Regular.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/GoogleSans_17pt-SemiBold.woff2", weight: "600", style: "normal" },
  ],
});

export const metadata: Metadata = {
  title: "Placement Cell - Government Model Engineering College",
  description: "Official placement portal for the college",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("h-full antialiased font-sans", gilroy.variable, googleSans.variable, geist.variable, geistMono.variable)} suppressHydrationWarning>
      <body className="min-h-full flex flex-col bg-background font-sans text-foreground">
        {children}
        <ScrollExperience />
      </body>
    </html>
  );
}
