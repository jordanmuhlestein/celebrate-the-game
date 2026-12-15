import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { BucketListAccountSession } from "@/components/bucket-list/BucketListAccount";
import Navbar from "@/components/Navbar";
import { SchoolBrandAccentProvider } from "@/components/SchoolBrandAccent";
import SiteFooter from "@/components/SiteFooter";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Celebrate The Game",
  description:
    "Celebrating college sports traditions, rivalries, history, and respectful fandom.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SchoolBrandAccentProvider>
          <BucketListAccountSession />
          <a className="skip-link" href="#main-content">Skip to main content</a>
          <Navbar />
          <div id="main-content" tabIndex={-1} className="flex flex-1 flex-col">
            {children}
          </div>
        </SchoolBrandAccentProvider>
        {process.env.NEXT_PUBLIC_CTG_FIXTURE_MODE === "1" && (
          <p style={{ margin: 0, padding: "12px 20px", textAlign: "center", background: "var(--ctg-warm-ivory)", color: "var(--ctg-heritage-teal)" }}>
            Read-only preview with sample data
          </p>
        )}
        <SiteFooter />
        {process.env.VERCEL_ENV === "production" &&
          process.env.NEXT_PUBLIC_CTG_FIXTURE_MODE !== "1" &&
          process.env.CTG_PREVIEW_FIXTURES !== "1" && <Analytics />}
      </body>
    </html>
  );
}
