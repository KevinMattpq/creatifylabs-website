import type { Metadata } from "next";
import { Inter, Syne } from "next/font/google";
import "./globals.css";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import { getDictionary } from "./i18n/server";
import { siteDescription, siteName, siteTitle, siteUrl } from "./data/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// Expressive display face for big headlines; Inter stays for body text
const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    // Inner pages set just their own name, e.g. "Our Work | Creatify Labs"
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName,
    title: siteTitle,
    description: siteDescription,
    url: "/",
    locale: "en_US",
    alternateLocale: ["es_ES"],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const { lang, t } = await getDictionary();

  return (
    <html
      lang={lang}
      className={`${inter.variable} ${syne.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <Navbar lang={lang} t={t.nav} />
        {children}
        <Footer />
      </body>
    </html>
  );
}
