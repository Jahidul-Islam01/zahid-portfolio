
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
});

export const metadata = {
  metadataBase: new URL("https://example.com"),

  title: {
    default: "Zahid | SEO Specialist & Content Strategist",
    template: "%s | Zahid",
  },

  description:
    "Explore Zahid's professional portfolio featuring 3+ years of SEO experience, content writing, keyword research, Canva design, WordPress page editing, and 20+ completed projects.",

  keywords: [
    "Zahid SEO Specialist",
    "SEO Expert",
    "SEO Portfolio",
    "Content Writer",
    "Keyword Research",
    "On Page SEO",
    "Technical SEO",
    "Content Strategy",
    "WordPress Page Editor",
    "Canva Designer",
  ],

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${jakarta.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
