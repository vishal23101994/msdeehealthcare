import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "MSDEE Healthcare Services | Global Healthcare Support",
  description:
    "MSDEE Healthcare Services Pvt. Ltd. provides secure, HIPAA-aligned, and scalable healthcare outsourcing solutions including medical billing, coding, data management, and patient support.",

  icons: {
    icon: "/favicon.png",
  },

  openGraph: {
    title: "MSDEE Healthcare Services",
    description:
      "Reliable, secure, and globally connected healthcare support services.",
    url: "https://msdeehealthcare.com",
    siteName: "MSDEE Healthcare",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "MSDEE Healthcare Services",
      },
    ],
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[var(--page-bg)]">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
