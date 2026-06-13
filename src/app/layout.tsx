import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { LoadingScreen } from "@/components/layout/LoadingScreen";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "FitPro Elite | Premium Gym & Fitness",
    template: "%s | FitPro Elite",
  },
  description:
    "Transform your body with elite training programs, world-class coaches, and cutting-edge fitness technology. Join FitPro Elite today.",
  icons: {
    icon: "/favicon.svg",
  },
  keywords: [
    "gym",
    "fitness",
    "personal training",
    "bodybuilding",
    "CrossFit",
    "workout",
    "nutrition",
    "membership",
    "FitPro Elite",
  ],
  authors: [{ name: "FitPro Elite" }],
  creator: "FitPro Elite",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://fitproelite.com",
    siteName: "FitPro Elite",
    title: "FitPro Elite | Premium Gym & Fitness",
    description:
      "Elite training programs, world-class coaches, and cutting-edge fitness technology.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=1200&h=630&fit=crop",
        width: 1200,
        height: 630,
        alt: "FitPro Elite Gym",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FitPro Elite | Premium Gym & Fitness",
    description:
      "Transform your body with elite training programs and world-class coaches.",
    images: [
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=1200&h=630&fit=crop",
    ],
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark scroll-smooth">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}
      >
        <ThemeProvider>
          <LoadingScreen />
          <ScrollProgress />
          <CustomCursor />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
