import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Transcript to Roadmap - AI Strategy Decomposition",
  description:
    "Transform meeting transcripts and strategy documents into structured product roadmaps using AI-powered analysis.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900 antialiased">
        {children}
      </body>
    </html>
  );
}
