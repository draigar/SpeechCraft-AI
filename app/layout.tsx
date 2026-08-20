import type { Metadata } from "next";
import { GameProvider } from "@/lib/game-context";
import "./globals.css";
import { APP_NAME } from "@/lib/constants";

const geistSans = { variable: "--font-geist-sans" };
const geistMono = { variable: "--font-geist-mono" };

export const metadata: Metadata = {
  title: `${APP_NAME} — Learn How Machines Hear & Speak`,
  description:
    "An interactive educational game that teaches you how Speech-to-Text and Text-to-Speech AI pipelines work — through play, code, and discovery.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body suppressHydrationWarning className="min-h-full flex flex-col relative overflow-x-hidden">
        {/* Ambient background blobs */}
        <div
          className="fixed inset-0 pointer-events-none z-0"
          aria-hidden="true"
        >
          <div className="blob blob-1" />
          <div className="blob blob-2" />
          <div className="blob blob-3" />
        </div>

        {/* Content */}
        <GameProvider>
          <div className="relative z-10 flex flex-col flex-1">{children}</div>
        </GameProvider>
      </body>
    </html>
  );
}
