import Dashboard from "./Dashboard";
import { Metadata } from "next";

export default async function page() {
  return (
    <div>
      <Dashboard />
    </div>
  );
}

export const metadata: Metadata = {
  title: "Dashboard",
  twitter: {
    title: `Dashboard`,
  },
  openGraph: {
    title: `Dashboard`,
  },
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_FRONTEND_URL ?? ""}/dashboard`,
  },
  robots: {
    index: false,
    follow: false,
  },
};
