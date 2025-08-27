import type { Metadata } from "next";
import { Roboto, Roboto_Mono, Noto_Serif } from "next/font/google";
import "./globals.css";
import { metaConfig } from "@/meta-data/meta-config";

// 1️⃣ Load fonts
const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
});

const robotoMono = Roboto_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto-mono",
});

const notoSerif = Noto_Serif({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-noto-serif",
});

export const metadata: Metadata = {
  title: metaConfig.title,
  description: metaConfig.description,
  icons: {
    icon: metaConfig.icons.icon,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // 2️⃣ Combine font variables for Tailwind
  const cl = `${roboto.variable} ${robotoMono.variable} ${notoSerif.variable}`;

  return (
    <html lang="en" className={cl}>
      <meta property="og:title" content={metaConfig.ogTitle} />
      <body>{children}</body>
    </html>
  );
}
