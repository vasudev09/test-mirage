import { Metadata } from "next";
import Account from "./Account";

export default async function page() {
  return (
    <div>
      <Account />
    </div>
  );
}

export const metadata: Metadata = {
  title: "Account",
  twitter: {
    title: `Account`,
  },
  openGraph: {
    title: `Account`,
  },
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_FRONTEND_URL ?? ""}/account`,
  },
  robots: {
    index: false,
    follow: false,
  },
};
