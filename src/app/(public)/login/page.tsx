import { getAuth } from "@/lib/auth";
import Login from "./Login";
import { Metadata } from "next";
import { redirect } from "next/navigation";

export default async function page() {
  const auth = await getAuth();
  if (auth?.loggedIn) {
    redirect("/dashboard");
  }

  return (
    <div>
      <Login auth={auth} />
    </div>
  );
}

export const metadata: Metadata = {
  title: "Login",
  twitter: {
    title: `Login`,
  },
  openGraph: {
    title: `Login`,
  },
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_FRONTEND_URL ?? ""}/login`,
  },
};
