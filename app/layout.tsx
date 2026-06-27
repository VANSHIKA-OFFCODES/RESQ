import type { Metadata } from "next";
import "./globals.css";
import SmartAssistant from "@/components/SmartAssistant";

export const metadata: Metadata = {
  title: "RESQ",
  description: "Food Rescue Infrastructure",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50">
        <SmartAssistant />
        {children}
      </body>
    </html>
  );
}
