import ThemeInitializer from "@/components/ThemeInitializer";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Library Admin",
    description: "an university app admin",
    icons: {
        icon: "./favicon.ico",
    }
};

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeInitializer />
        {children}
      </body>
    </html>
  );
}