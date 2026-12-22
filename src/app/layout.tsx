import type { Metadata } from "next";
import { Instrument_Serif, Space_Grotesk, Space_Mono } from "next/font/google";
import { siteConfig } from "@/config/site.config";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap"
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap"
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
  display: "swap"
});

const OG_IMAGE_URL = "https://apoorv-xs.github.io/architecture-studio/og-image.png";

export const metadata: Metadata = {
  title: `${siteConfig.studioName} | ${siteConfig.tagline}`,
  description: siteConfig.heroSubline,
  openGraph: {
    type: "website",
    title: `${siteConfig.studioName} | ${siteConfig.tagline}`,
    description: siteConfig.heroSubline,
    url: "https://apoorv-xs.github.io/architecture-studio/",
    siteName: siteConfig.studioName,
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: `${siteConfig.studioName} architectural residence hero`
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.studioName} | ${siteConfig.tagline}`,
    description: siteConfig.heroSubline,
    images: [OG_IMAGE_URL]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const storageKey = siteConfig.themeStorageKey;
  return (
    <html
      lang="en"
      data-theme="day"
      className={`${instrumentSerif.variable} ${spaceGrotesk.variable} ${spaceMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preload" as="image" href="/architecture-studio/images/project-villa-before.webp" />
        <link rel="preload" as="image" href="/architecture-studio/images/project-villa-after.webp" />
      </head>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('${storageKey}');if(t==='night'||t==='day'){document.documentElement.setAttribute('data-theme',t);}}catch(e){}})();`
          }}
        />
        {children}
      </body>
    </html>
  );
}
