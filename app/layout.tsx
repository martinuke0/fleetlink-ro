import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FleetLink RO - Șoferi și curieri la cerere",
  description: "Platformă pentru companii din România să găsească rapid șoferi și curieri. Deficit major pe piață.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro">
      <body className="min-h-screen bg-slate-50 text-slate-900">{children}</body>
    </html>
  );
}
