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

export const metadata: Metadata = {
  title: `${siteConfig.studioName} | ${siteConfig.tagline}`,
  description: siteConfig.heroSubline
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
