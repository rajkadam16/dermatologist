import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "DermaCare - Expert Dermatology & Skin Care Clinic | Dr. Sarah Mitchell",
  description: "Premium dermatology services with 15+ years of experience. Board-certified dermatologist offering acne treatment, anti-aging, laser therapy, hair restoration & cosmetic procedures. Book your consultation today.",
  keywords: [
    "dermatologist",
    "skin care",
    "acne treatment",
    "anti-aging",
    "laser treatment",
    "hair restoration",
    "cosmetic dermatology",
    "board certified dermatologist",
    "skin specialist",
    "dermatology clinic"
  ],
  authors: [{ name: "Dr. Sarah Mitchell, MD" }],
  creator: "DermaCare Clinic",
  publisher: "DermaCare",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://dermacare-clinic.vercel.app'), // Update with your actual domain
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "DermaCare - Expert Dermatology & Skin Care",
    description: "Transform your skin with board-certified dermatologist Dr. Sarah Mitchell. 15+ years experience, 10,000+ happy patients, 98% success rate.",
    url: 'https://dermacare-clinic.vercel.app',
    siteName: 'DermaCare',
    images: [
      {
        url: '/og-image.png', // You'll need to create this
        width: 1200,
        height: 630,
        alt: 'DermaCare - Premium Dermatology Clinic',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DermaCare - Expert Dermatology & Skin Care',
    description: 'Board-certified dermatologist with 15+ years experience. Acne treatment, anti-aging, laser therapy & more.',
    images: ['/og-image.png'], // You'll need to create this
    creator: '@dermacare',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code', // Add your Google Search Console verification
    // yandex: 'your-yandex-verification-code',
    // bing: 'your-bing-verification-code',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#4A90E2" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
