import { NextResponse } from "next/server";
import { isAxiosError } from "axios";
import { axiosInstance } from "@/lib/api";

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const response = await axiosInstance.post(
      `/login?phone=${data.phone}&password=${data.password}`
    );

    const { token } = response.data;
    const res = NextResponse.json(response.data, { status: response.status });
    // server side session management
    if (token) {
      res.cookies.set("access_token", token, {
        httpOnly: true,
        secure: process.env.NEXT_PUBLIC_ENV === "development" ? false : true,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7, // 7 days
      });
    }

    return res;
  } catch (e: unknown) {
    let message = "An unexpected error occurred.";
    let statusCode = 500;

    if (isAxiosError(e)) {
      statusCode = e.response?.status || 500;
      message = e.response?.data?.message || e.message || message;
    } else if (e instanceof Error) {
      message = e.message || message;
    }

    return NextResponse.json({ message }, { status: statusCode });
  }
}
