import type { Metadata } from "next";
import { Bodoni_Moda, Manrope } from "next/font/google";
import "./globals.css";

const displayFont = Bodoni_Moda({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const bodyFont = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: "Larry To | AI Engineer and Data Science Portfolio",
  description:
    "A premium personal portfolio for Larry To featuring selected AI work, experience, and contact information.",
  icons: {
    icon: "/favicon-lt.svg?v=3",
    shortcut: "/favicon-lt.svg?v=3",
    apple: "/favicon-lt.svg?v=3",
  },
  openGraph: {
    title: "Larry To | AI Engineer and Data Science Portfolio",
    description:
      "Selected machine learning and agentic AI projects, experience highlights, and contact details.",
    type: "website",
    url: "https://example.com",
    images: [{ url: "/monogram.svg", width: 160, height: 160 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Larry To | AI Engineer and Data Science Portfolio",
    description:
      "Selected machine learning and agentic AI projects, experience highlights, and contact details.",
    images: ["/monogram.svg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${displayFont.variable} ${bodyFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');document.documentElement.setAttribute('data-theme',t==='light'?'light':'dark');}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();`,
          }}
        />
        {children}
      </body>
    </html>
  );
}
