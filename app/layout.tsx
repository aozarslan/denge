import type { Metadata } from "next";
import "./globals.css";
import Disclaimer from "@/components/Disclaimer";

export const metadata: Metadata = {
  title: "Denge — iyi-oluş koçu",
  description:
    "CBT temelli ruhsal iyi-oluş ve öz-yardım koçu. Terapi değildir, tanı koymaz.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <body className="flex min-h-screen flex-col bg-slate-50 text-slate-800 antialiased">
        <main className="flex-1">{children}</main>
        <Disclaimer />
      </body>
    </html>
  );
}
