
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
});

const title = "Jahidul Islam | Full Stack Developer & SEO Expert";

const description =
  "Explore Jahidul Islam's portfolio, showcasing expertise in full-stack web development, SEO, content strategy, and digital solutions.";

const siteUrl = "https://jahidul-islam01-portfolio.vercel.app";

export const metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: title,
    template: "%s | Jahidul Islam",
  },

  description,

  keywords: [
    "Jahidul Islam",
    "Jahidul Islam Portfolio",
    "Full Stack Developer",
    "SEO Expert",
    "Web Development",
    "Next.js Developer",
    "React Developer",
    "Technical SEO",
    "On-Page SEO",
    "Keyword Research",
    "SEO Content Writing",
    "Content Strategy",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "Jahidul Islam Portfolio",
    type: "website",
    locale: "en_US",
  },

  twitter: {
    card: "summary_large_image",
    title,
    description,
  },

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
