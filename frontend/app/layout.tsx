import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "KazuoTrack",
  description: "Visão geral das suas finanças",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        <div className="min-h-screen bg-linear-to-b from-cyan-800 to-slate-900">
          {children}
        </div>
      </body>
    </html>
  );
}
