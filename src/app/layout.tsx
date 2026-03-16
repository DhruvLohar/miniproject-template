import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AuthStoreHydrator } from "@/components/custom/auth/auth-store-hydrator";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mini Project Template",
  description: "Created by DhruvLohar",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AuthStoreHydrator />
        {children}
      </body>
    </html>
  );
}
