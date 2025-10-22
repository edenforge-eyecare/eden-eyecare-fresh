import React from "react";
import { Inter } from 'next/font/google';
import { Toaster } from 'sonner';
import './globals.css'
import './globals-accessibility.css'

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
  preload: true,
  variable: '--font-inter',
});

export const metadata = {
  title: 'EyeCare Patient Portal',
  description: 'Advanced Eye Care Patient Portal',
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-gray-50 font-sans">
        {children}
        <Toaster position="top-right" expand={false} richColors />
      </body>
    </html>
  );
}
