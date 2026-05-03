import "../lib/fonts/_active.css";
import "../lib/fonts/_vars.css";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Matched With Toa - 運命のお相手とマッチング",
  description: "10問の性格診断で、あなたにぴったりの理想のお相手をご紹介します。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body
        className="antialiased font-body"
      >
        {children}
      </body>
    </html>
  );
}
