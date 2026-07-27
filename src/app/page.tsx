import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";
import HomePage from "@/components/HomePage";

const LAUNCH_DATE = new Date("2026-10-01T00:00:00");

export const metadata: Metadata = {
  title: "Faint — Quietly unforgettable.",
  description:
    "Elegant women's clothing for the woman who doesn't need to try. Shop the Faint collection at wearfaint.com.",
  openGraph: {
    title: "Faint — Quietly unforgettable.",
    description: "Elegant women's clothing. Shop wearfaint.com.",
    type: "website",
  },
};

export default function Page() {
  const isLive = new Date() >= LAUNCH_DATE;
  return isLive ? <HomePage /> : <ComingSoon />;
}
