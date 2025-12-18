import type { Metadata } from "next";
import { Spline_Sans } from "next/font/google";
import "./globals.css";

const spline = Spline_Sans({
  subsets: ["latin"],
  variable: "--font-spline",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "MovieDB Dashboard",
  description: "Your movie database",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        {/* Load Material Symbols via CDN for simplicity, or install via npm */}
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${spline.variable} font-display bg-background-light dark:bg-background-dark text-[#1b0e0e] dark:text-[#fcf8f8] min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
