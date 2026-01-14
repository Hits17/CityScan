import type { Metadata } from "next";
import { Outfit } from "next/font/google"; // Using Outfit as requested/implied by "Google Fonts like Inter... Outfit"
import "./globals.css";
import { AppProvider } from '@/lib/AppContext';

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CityScan | Agentic Urban Planning",
  description: "Advanced agentic city-planning application powered by Gemini 3 Pro.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} antialiased`}>
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
