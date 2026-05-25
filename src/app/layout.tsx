import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Benford's Law Analyzer & Dashboard",
  description: "A premium interactive dashboard to analyze datasets against Benford's Law (First-Digit Law). Generate distributions, upload accounting data, and verify statistical conformity.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
