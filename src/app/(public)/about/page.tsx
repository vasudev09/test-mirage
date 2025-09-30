import About from "./About";
import { Metadata } from "next";

export default async function page() {
  return (
    <div>
      <About />
    </div>
  );
}

export const metadata: Metadata = {
  title: "About",
  twitter: {
    title: `About`,
  },
  openGraph: {
    title: `About`,
  },
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_FRONTEND_URL ?? ""}/about`,
  },
};
