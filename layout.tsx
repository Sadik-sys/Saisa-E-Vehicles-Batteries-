import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SAISA Electrical Vehicles & Batteries | Pure Lithium-Pure Power.",
  description:
    "SAISA manufactures customised lithium-ion battery solutions for electric scooters, bikes, autos and other EV applications in Macharla, Andhra Pradesh.",
  keywords: [
    "SAISA Batteries",
    "Lithium Ion Batteries",
    "EV Batteries Macharla",
    "Electric Scooter Batteries",
    "Custom EV Battery Packs"
  ]
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
