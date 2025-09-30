"use client";

import { useAuth } from "@/providers/AuthProvider";
import { useRouter } from "next/navigation";

export default function Account() {
  const { user, loggedIn } = useAuth();
  const router = useRouter();
  return (
    <div>
      <div>Account</div>
      <button className="border p-2" onClick={() => router.push("/dashboard")}>
        Dashboard
      </button>
    </div>
  );
}
