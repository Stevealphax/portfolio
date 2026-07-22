import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const serifFont = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const sansFont = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Abdelouafi Abajy — E-commerce Entrepreneur & Digital Marketer",
  description: "Official portfolio of Abdelouafi Abajy: E-commerce Entrepreneur, Digital Marketing Specialist, and Graphic Designer based in Tangier, Morocco.",
  keywords: [
    "Abdelouafi Abajy",
    "E-commerce Entrepreneur",
    "Digital Marketing Specialist",
    "Graphic Designer",
    "Shopify",
    "Tangier Morocco",
    "Meta Ads",
    "TikTok Ads",
    "Print on Demand"
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${serifFont.variable} ${sansFont.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#faf8f5] text-[#18181b] selection:bg-[#18181b] selection:text-white">
        {children}
      </body>
    </html>
  );
}
