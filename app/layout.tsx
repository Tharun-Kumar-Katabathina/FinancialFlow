import "./globals.css";
import type { Metadata } from "next";
import TopNav from "../components/TopNav";

export const metadata: Metadata = {
  title: "FinPath | Personal Finance Navigator",
  description: "Human-centered budgeting and financial coaching experience."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen">
          <TopNav />
          <main className="mx-auto w-full max-w-6xl px-6 pb-16 pt-10">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
