"use client";

import { useAuth } from "@/providers/AuthProvider";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const { user, loggedIn } = useAuth();
  const router = useRouter();

  const logout = async () => {
    try {
      const res = await axios.get(`${process.env.NEXT_PUBLIC_FRONTEND_URL ?? ""}/api/auth/logout`);
      window.location.reload();
    } catch (e: unknown) {
      console.log(e);
    }
  };

  return (
    <div>
      <div>Dashboard</div>
      <div>{user?.userName}</div>
      <button className="border p-2" onClick={() => logout()}>
        Logout
      </button>
      <button className="border p-2" onClick={() => router.push("/")}>
        Home
      </button>
      <button className="border p-2" onClick={() => router.push("/dashboard")}>
        Dashboard
      </button>
      <button className="border p-2" onClick={() => router.push("/account")}>
        account
      </button>
    </div>
  );
}
