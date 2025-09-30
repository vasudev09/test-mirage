"use client";

import { showToast } from "@/hooks/useToast";
import { Auth } from "@/types/auth";
import axios, { isAxiosError } from "axios";
import { useRouter } from "next/navigation";

export default function Login({ auth }: { auth: Auth }) {
  const router = useRouter();

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    try {
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_FRONTEND_URL ?? ""}/api/auth/login`,
        data
      );
      showToast("success", "LogIn Successful!");
      router.push("/dashboard");
    } catch (e: unknown) {
      let message = "An unexpected error occurred.";
      if (isAxiosError(e)) {
        message = e.response?.data?.message || e.message || message;
      } else if (e instanceof Error) {
        message = e.message || message;
      }
      showToast("error", message);
    }
  };
  return (
    <div>
      <div>Login</div>
      <div>
        <form onSubmit={onSubmit}>
          <input type="text" name="phone" placeholder="Phone" />
          <input type="password" name="password" placeholder="Password" />
          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
}
