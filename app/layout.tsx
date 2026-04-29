import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "../src/components/Navbar";
import BackendStatus from "../src/components/BackendStatus";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Nutmeals",
  description: "Food as preventive pharmacy",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen flex flex-col bg-gray-50 text-gray-900 dark:bg-zinc-950 dark:text-gray-100`}>
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <footer className="bg-white dark:bg-zinc-900 border-t border-gray-200 dark:border-zinc-800 py-6 mt-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
            <p className="text-sm text-gray-500">© 2024 Nutmeals. All rights reserved.</p>
            <BackendStatus />
          </div>
        </footer>
      </body>
    </html>
  );
}
