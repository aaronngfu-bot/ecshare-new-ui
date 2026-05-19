import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "EC-Share - Android device mirroring for teams",
    template: "%s",
  },
  description:
    "EC-Share is EaseCity's Android device mirroring product for developer, QA, and support teams.",
  applicationName: "EC-Share",
  authors: [{ name: "EaseCity Technologies Limited" }],
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
