import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cortexa | AI Career Mentor",
  description: "Career growth powered by persistent agent memory.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased selection:bg-black selection:text-white">
        {children}
      </body>
    </html>
  );
}