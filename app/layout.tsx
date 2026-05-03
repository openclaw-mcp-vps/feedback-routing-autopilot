import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Feedback Routing Autopilot — Route customer feedback to the right team instantly",
  description: "AI analyzes support tickets and feedback to automatically route to engineering, sales, or product teams. Stop losing feedback in the noise."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="e40552e4-10c3-4889-a7ad-018e84aaa3dd"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
