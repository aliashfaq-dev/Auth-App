import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "AuthDesk — Secure workspace", description: "Simple JWT authentication and personal record management." };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
