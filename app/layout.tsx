import type { Metadata } from "next";
import "./globals.css";
import ScrollEffects from "./scroll-effects";
import DclnChatbot from "./components/dcln-chatbot";

export const metadata: Metadata = {
  title: "Doxa City Leadership Network | Faith. Leadership. Impact.",
  description:
    "A community for people growing in faith, character and the capacity to make a meaningful difference wherever they lead.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased"><ScrollEffects />{children}<DclnChatbot /></body>
    </html>
  );
}
