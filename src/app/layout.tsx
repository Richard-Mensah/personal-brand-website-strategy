import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Richard Mensah | AI, Leadership & Global Impact",
  description:
    "A living intellectual ecosystem showcasing Richard Mensah's work in AI systems, climate intelligence, youth leadership, and SDG-driven innovation.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#050b1a] text-slate-100 antialiased selection:bg-cyan-300/30 selection:text-cyan-100">
        {children}
      </body>
    </html>
  );
}
