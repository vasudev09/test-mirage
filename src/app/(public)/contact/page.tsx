import Contact from "./Contact";
import { Metadata } from "next";

export default async function page() {
  return (
    <div>
      <Contact />
    </div>
  );
}

export const metadata: Metadata = {
  title: "Contact",
  twitter: {
    title: `Contact`,
  },
  openGraph: {
    title: `Contact`,
  },
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_FRONTEND_URL ?? ""}/contact`,
  },
};
