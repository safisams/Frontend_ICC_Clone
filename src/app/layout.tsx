import type { Metadata } from "next";
import { Rubik } from "next/font/google";
import localFont from "next/font/local";
import { ColorSchemeScript, MantineProvider, mantineHtmlProps } from "@mantine/core";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./globals.css";
import { theme } from "@/theme";

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-rubik",
});

// Icon font from the original site (used by the Icon component as `font-flaticon`)
const flaticon = localFont({
  src: "../../public/assets/fonts/flaticon.woff2",
  variable: "--font-flaticon-face",
  display: "block",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://icc.com.bd"),
  title: "ICC Communication Ltd — Fast & Reliable Internet in Bangladesh",
  description:
    "ICC Communication Ltd is a leading nationwide ISP in Bangladesh, providing high-speed, affordable internet for homes, businesses, and enterprises with 24/7 support and 99.9% uptime.",
  keywords:
    "ICC Communication, broadband internet, internet service provider, ISP Bangladesh, fiber internet, wireless internet, satellite internet, corporate connectivity, high speed internet, MPLS VPN, rural internet, IP telephony",
  authors: [{ name: "ICC Communication Ltd" }],
  robots: "index, follow",
  // Favicon and iOS home-screen icon (files in public/assets/img)
  icons: {
    icon: { url: "/assets/img/icon.png", type: "image/png", sizes: "114x114" },
    apple: { url: "/assets/img/apple-icon.png", type: "image/png", sizes: "114x114" },
  },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "ICC Communication",
    title: "ICC Communication — Nationwide Internet Service Provider",
    description:
      "Nationwide internet solutions with ultra-fast speeds, seamless connectivity, 24/7 support, and secure MPLS networks. Connecting Bangladesh since 2010.",
    images: [{ url: "/assets/img/logo.png", width: 240, height: 90 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ICC Communication Ltd — Nationwide Internet Provider in Bangladesh",
    description:
      "Experience high-speed broadband, reliable connectivity, and 24/7 support with ICC Communication Ltd — your trusted ISP since 2010.",
    images: ["/assets/img/logo.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${rubik.variable} ${flaticon.variable}`} {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript forceColorScheme="light" />
      </head>
      {/* Body defaults; utilities win over Mantine's global body styles */}
      <body className="m-0 bg-white font-sans text-[16px] leading-normal font-normal text-body subpixel-antialiased">
        <MantineProvider theme={theme} forceColorScheme="light">
          {children}
        </MantineProvider>
      </body>
    </html>
  );
}
