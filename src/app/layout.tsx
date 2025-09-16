import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "CiviHelp Admin Portal",
  description: "Manage civic issues and empower communities with CiviHelp.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn("min-h-screen bg-background font-sans antialiased", inter.variable)}>
        <div className="relative flex min-h-screen flex-col">
            <Navbar />
            {/* Reduced horizontal padding for a wider content area */}
            <main className="flex-1 px-4 md:px-8 py-8">
                {children}
            </main>
        </div>
      </body>
    </html>
  );
}

