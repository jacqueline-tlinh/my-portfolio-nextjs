import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Linh Nguyen's Portfolio",
  description: "Backend Developer & Student-researcher portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}