import type { Metadata } from "next";
import "./globals.css";
import { inter } from "./fonts";
import ToastProvider from "@/providers/ToastProvider";

export const metadata: Metadata = {
  title: "Project Mirage",
  description: "Project Mirage",
  metadataBase: new URL(`${process.env.NEXT_PUBLIC_FRONTEND_URL ?? ""}`),
  applicationName: "Project Mirage",
  keywords: [""],
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_FRONTEND_URL ?? ""}`,
    languages: {
      en: "en",
    },
  },
  manifest: `${process.env.NEXT_PUBLIC_FRONTEND_URL ?? ""}/site.webmanifest`,
  icons: {
    icon: `${process.env.NEXT_PUBLIC_FRONTEND_URL ?? ""}/favicon/favicon.ico`,
    shortcut: `${process.env.NEXT_PUBLIC_FRONTEND_URL ?? ""}/favicon/favicon-32x32.png`,
    apple: `${process.env.NEXT_PUBLIC_FRONTEND_URL ?? ""}/favicon/favicon.png`,
  },

  robots: {
    index: true,
    follow: true,
  },

  twitter: {
    card: "summary_large_image",
    title: "Project Mirage",
    description: "Project Mirage",
    siteId: "Project Mirage",
    images: [
      {
        url: `${process.env.NEXT_PUBLIC_FRONTEND_URL ?? ""}/images/logo.png`,
      },
      {
        url: `${process.env.NEXT_PUBLIC_FRONTEND_URL ?? ""}/favicon/favicon-32x32.png`,
      },
    ],
  },

  openGraph: {
    title: "Project Mirage",
    description: "Project Mirage",
    images: [
      {
        url: `${process.env.NEXT_PUBLIC_FRONTEND_URL ?? ""}/images/logo.png`,
      },
      {
        url: `${process.env.NEXT_PUBLIC_FRONTEND_URL ?? ""}/favicon/favicon-32x32.png`,
      },
    ],
    type: "website",
    url: `${process.env.NEXT_PUBLIC_FRONTEND_URL ?? ""}`,
    siteName: "Project Mirage",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased min-w-[360px] max-w-[2000px] mx-auto`}>
        <ToastProvider />
        {children}
      </body>
    </html>
  );
}
