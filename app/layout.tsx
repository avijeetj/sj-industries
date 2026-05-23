import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "SJ HOMEWARE | PET Bottles & Jars Manufacturer",
  description:
    "SJ HOMEWARE by SJ Industries manufactures and supplies premium-quality PET bottles and jars for food, pharmaceutical, cosmetics, personal care, household, and industrial packaging.",
  openGraph: {
    title: "SJ HOMEWARE | Manufacturer of PET Bottles & Jars",
    description:
      "Plastic manufacturer and distributor of premium PET bottles and jars. DM for orders.",
    images: [
      {
        url: "/sj-homeware-thumbnail.svg",
        width: 1200,
        height: 630,
        alt: "SJ HOMEWARE PET bottles and jars thumbnail",
      },
    ],
  },
  icons: {
    icon: "/sj-homeware-logo.jpg",
    apple: "/sj-homeware-logo.jpg",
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
