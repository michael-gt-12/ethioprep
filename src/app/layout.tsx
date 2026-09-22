import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/components/providers/AuthProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "EthioPrep — Ethiopian National Exam (EUEE) Preparation Platform",
  description:
    "Practice authentic past EUEE questions for Grade 12 Ethiopian students. Track your performance with personal analytics, identify weak areas, and get adaptive recommendations for university admission success.",
  keywords: [
    "EUEE",
    "Ethiopian University Entrance Examination",
    "Grade 12 exam practice",
    "Ethiopian exam prep",
    "Physics EUEE",
    "Mathematics EUEE",
    "ASTU",
    "EthioPrep",
  ],
  authors: [{ name: "Michael Gizachew Tefera" }],
  openGraph: {
    title: "EthioPrep — Ethiopian University Entrance Examination Prep",
    description:
      "Full-stack exam preparation platform with 100+ past EUEE questions, instant explanations, and student performance tracking.",
    siteName: "EthioPrep",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} dark`}>
      <body className="min-h-screen flex flex-col font-sans bg-slate-950 text-slate-100 antialiased selection:bg-emerald-500 selection:text-white">
        <AuthProvider>
          <Navbar />
          <main className="flex-1 flex flex-col">{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
