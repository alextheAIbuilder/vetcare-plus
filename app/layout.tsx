import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VetCare Plus — Compassionate Care for Your Furry Family",
  description:
    "Full-service veterinary clinic offering wellness, surgery, dental, emergency care & exotic pet services. Trusted by thousands of families.",
  keywords: "veterinary clinic, vet, pet care, animal hospital, dog vet, cat vet",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
