import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { EnhancedAnalytics } from "@/components/analytics";
import { cn } from "@/lib/utils";
import "./globals.css";
import "./code-highlight.css";

export const metadata: Metadata = {
  manifest: "/manifest.json",
  title: {
    default: "Thirunavukkarasu Muthusamy - Engineering Leader",
    template: "%s | Thirunavukkarasu Muthusamy",
  },
  description:
    "Engineering leader in Bengaluru with 15 years of building engineering teams and the systems businesses run on: lending, order and warehouse management, learning platforms and data.",
  keywords: [
    "Thirunavukkarasu Muthusamy",
    "Engineering Leader",
    "Head of Engineering",
    "Engineering Leadership",
    "System Architecture",
    "Fullstack Developer",
    "Developer Experience",
    "Team Building",
    "Product Development",
    "Technology Leadership",
    "Software Architecture",
    "Engineering Management",
    "Technical Leadership",
    "B2B Products",
    "EdTech",
    "Formzillion",
  ],
  authors: [
    {
      name: "Thirunavukkarasu Muthusamy",
      url: "https://thiru.site",
    },
  ],
  creator: "Thirunavukkarasu Muthusamy",
  publisher: "Thirunavukkarasu Muthusamy",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://thiru.site"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://thiru.site",
    title: "Thirunavukkarasu Muthusamy - Engineering Leader",
    description:
      "Engineering leader in Bengaluru with 15 years of building engineering teams and the systems businesses run on: lending, order and warehouse management, learning platforms and data.",
    siteName: "Thirunavukkarasu Muthusamy",
    images: [
      {
        url: "https://avatars.githubusercontent.com/u/3192747?v=4",
        width: 400,
        height: 400,
        alt: "Thirunavukkarasu Muthusamy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Thirunavukkarasu Muthusamy - Engineering Leader",
    description:
      "Engineering leader with 15 years of building engineering teams and the systems businesses run on.",
    images: ["https://avatars.githubusercontent.com/u/3192747?v=4"],
    creator: "@thiru_saa",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
    yandex: "your-yandex-verification-code",
    yahoo: "your-yahoo-verification-code",
  },
  other: {
    "msapplication-TileColor": "#000000",
    "theme-color": "#000000",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "default",
    "apple-mobile-web-app-title": "Thiru.site",
    "application-name": "Thiru.site",
    "format-detection": "telephone=no",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "h-full antialiased",
        GeistSans.variable,
        GeistMono.variable
      )}
    >
      <body className="antialiased bg-white dark:bg-black text-black dark:text-white">
        <div className="max-w-2xl mx-auto px-4 py-8">
          <Navbar />
          <main className="mt-8">{children}</main>
          <Footer />
        </div>
        <EnhancedAnalytics />
      </body>
    </html>
  );
}
