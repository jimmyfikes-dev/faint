import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Faint — Modest never meant invisible.",
  description:
    "Faint — elegant, modest women's clothing. Launching August 1st. Join the list for early access.",
  openGraph: {
    title: "Faint — Modest never meant invisible.",
    description: "Elegant, modest women's clothing. Launching August 1st.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" style={{ height: "100%" }}>
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-QY0G744DXX"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-QY0G744DXX');
          `}
        </Script>
      </head>
      <body style={{ height: "100%" }}>{children}</body>
    </html>
  );
}
