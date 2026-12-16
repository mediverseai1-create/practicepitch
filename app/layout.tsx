import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: "PracticePitch | AI-native sales performance platform", template: "%s | PracticePitch" },
  description: "AI that simulates buyers, analyzes sales calls, flags deal risk and recommends the next action for B2B revenue teams.",
};
export default function Root({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}><body>{children}</body></html>;
}
