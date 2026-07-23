import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI for the Curious | Take AI for a Walk",
  description: "A private-by-design, interactive AI confidence workshop for employees.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
