import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Faint — Modest never meant invisible.",
  description: "Faint — elegant, modest women's clothing. Launching August 1st. Join the list for early access.",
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
      <body style={{ height: "100%" }}>{children}</body>
    </html>
  );
}
