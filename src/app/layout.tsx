import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: "CWA Science Classes | Abhishek Sir | Bihar Board | Class 9-12",
  description: "CWA Science Classes - Best coaching for Bihar Board Class 9 to 12. Physics, Chemistry & Maths by Abhishek Sir. Located at Godavari Complex, Patel High School, Mahesheshkunt.",
  keywords: "CWA Science Classes, Bihar Board, Class 9, Class 10, Class 11, Class 12, Physics, Chemistry, Maths, Abhishek Sir, Coaching, Tuition, Mahesheshkunt",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "CWA Science Classes | Abhishek Sir",
    description: "Best coaching for Bihar Board Class 9-12. Physics, Chemistry & Maths.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hi">
      <body className="antialiased">
        <Toaster position="top-right" />
        {children}
      </body>
    </html>
  );
}
