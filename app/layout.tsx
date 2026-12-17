import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SOA — Santé · Orientation · Avenir",
  description: "Un espace sûr pour s'informer, être accompagné et construire son avenir.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body>{children}</body></html>;
}
