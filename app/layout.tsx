import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const arnoPro = localFont({
  src: "../public/fonts/ArnoPro-Regular.otf",
  weight: "300",
  style: "normal",
  variable: "--font-arno",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Serena Congiu",
  description:
    "Serena Congiu, a Milan-born makeup artist with a passion for color and image, brings her expertise from Teatro alla Scala Academy to the Italian and international creative scene.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${arnoPro.variable} ${arnoPro.className}`}>
        {children}
      </body>
    </html>
  );
}
