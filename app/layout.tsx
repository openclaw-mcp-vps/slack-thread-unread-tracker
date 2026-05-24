import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SlackThreads – Never Miss Important Replies",
  description: "Tracks which Slack threads you've participated in but haven't seen latest replies. Get digest emails so you never miss important conversations."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="de22ebbf-3d70-4606-9502-1bb7c631d2dc"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  );
}
