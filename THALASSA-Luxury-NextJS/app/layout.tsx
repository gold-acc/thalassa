import type { Metadata } from "next";
import SplashScreen from "./SplashScreen";
import "./globals.css";

export const metadata: Metadata = {
  title: "THALASSA — Beauty, with a Greek soul",
  description:
    "وجهة جمال متوسطية عصرية مستوحاة من بحر إيجه | A contemporary Mediterranean beauty destination inspired by the Aegean Sea.",
  applicationName: "THALASSA Beauty Studio",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body>
        <SplashScreen />
        {children}
      </body>
    </html>
  );
}
