import { getAuth } from "@/lib/auth";
import { AuthProvider } from "@/providers/AuthProvider";
import { redirect } from "next/navigation";

export default async function Layout({ children }: { children: React.ReactNode }) {
  const auth = await getAuth();
  if (!auth.loggedIn) {
    redirect("/");
  }

  return (
    <div>
      <AuthProvider auth={auth}>
        <div>Login Layout</div>
        {children}
      </AuthProvider>
    </div>
  );
}
