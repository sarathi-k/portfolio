import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sarathi Kumar K — AI Engineer & Software Developer",
  description: "Portfolio of Sarathi Kumar K — Software Developer at CAMS Biometrics. Specializing in AI Engineering, Machine Learning, Deep Learning, Computer Vision, Biometric Systems, and Full Stack Development.",
  keywords: ["AI Engineer", "Software Developer", "Machine Learning", "Biometric Systems", "Python", "Deep Learning", "Computer Vision", "Full Stack Developer"],
  authors: [{ name: "Sarathi Kumar K" }],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
