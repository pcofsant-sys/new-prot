import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CFO Desk — Local Demo",
  description: "Deterministic monthly cash-flow advisory workspace for Indian D2C businesses."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-IN"><body>{children}</body></html>;
}
