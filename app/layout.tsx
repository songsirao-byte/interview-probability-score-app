import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://ips-score.vercel.app"),

  title: {
    default: "Interview Probability Score | Strategy-first Resume Score Alternative",
    template: "%s | Interview Probability Score",
  },

  description:
    "Interview Probability Score is a strategy-first alternative to resume score tools. Estimate your interview odds using match, timing, referral, location, company size, repost signal, and recruiting channel.",

  keywords: [
    "resume score",
    "ATS score",
    "resume scoring tool",
    "resume match score",
    "job application score",
    "interview probability",
    "interview odds calculator",
    "resume checker",
    "should I apply",
  ],

  openGraph: {
    type: "website",
    url: "https://ips-score.vercel.app",
    title: "Interview Probability Score",
    description:
      "Strategy-first alternative to resume score tools. Estimate your interview odds before you apply.",
    images: [
      {
        url: "/og",
        width: 1200,
        height: 630,
        alt: "Interview Probability Score",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Interview Probability Score",
    description:
      "Strategy-first alternative to resume score tools.",
    images: ["/og"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
