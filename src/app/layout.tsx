import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cursorPayload } from "@/data/site";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: cursorPayload.site.seo.meta_title,
  description: cursorPayload.site.seo.meta_description,
  metadataBase: new URL("https://meetaghera.dev"),
  openGraph: {
    title: cursorPayload.site.seo.meta_title,
    description: cursorPayload.site.seo.meta_description,
    url: "https://meetaghera.dev",
    siteName: cursorPayload.site.title,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        <div className="min-h-screen">
          <Header />
          <main className="pb-16 pt-6">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
