import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SAINI ALL RECHARGE",
  description: "Mobile recharge, DTH and digital services — one trusted platform.",
  manifest: "/manifest.webmanifest",
  applicationName: "SAINI ALL RECHARGE"
};
export const viewport: Viewport = { themeColor: "#16834a", width: "device-width", initialScale: 1 };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}