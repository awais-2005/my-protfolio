import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rana Awais — Full-Stack & AI Developer",
  description:
    "Portfolio of Rana Awais, a full-stack developer based in Islamabad building AI-native products with Next.js, Express, FastAPI, and the Gemini API.",
  metadataBase: new URL("https://ranaawais.dev"),
  icons: {
    icon: "/awais.jpg",
  },
  openGraph: {
    title: "Rana Awais — Full-Stack & AI Developer",
    description:
      "Full-stack developer building AI-native products end to end — from RAG pipelines to production UI.",
    images: ["/awais.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="relative bg-ink font-body">
        <div className="grain" aria-hidden="true" />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
