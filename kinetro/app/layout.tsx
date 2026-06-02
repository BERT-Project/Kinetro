import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import SmoothScroll from "./components/SmoothScroll";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kinetro — Movement, measured with care",
  description:
    "Kinetro measures cervical dystonia severity from a short phone video. An objective, at-home, ~5-minute check that helps patients and clinicians track progress over time.",
  metadataBase: new URL("https://kinetro.app"),
  openGraph: {
    title: "Kinetro — Movement, measured with care",
    description:
      "An objective, at-home, ~5-minute cervical dystonia assessment from your phone.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-bone text-ink">
        <SmoothScroll>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
