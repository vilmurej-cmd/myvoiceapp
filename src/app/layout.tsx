import type { Metadata } from "next";import "./globals.css";
export const metadata: Metadata = { title: "MY VOICE — AI Communication Assistant", description: "Your voice. Your words. Your way." };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="en" className="h-full"><body className="min-h-full flex flex-col bg-[#1E293B] text-[#F8FAFC] font-sans text-[20px]">{children}</body></html>; }
