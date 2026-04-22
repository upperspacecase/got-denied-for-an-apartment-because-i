import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Got Denied For An Apartment Because You Don't Have Paystubs",
  description:
    "Landlord-ready income report in 24 hours — for self-employed renters, 1099 contractors, and solo operators without paystubs.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://rsms.me/" />
        <link rel="stylesheet" href="https://rsms.me/inter/inter.css" />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}
