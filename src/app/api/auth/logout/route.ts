import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function GET(request: Request) {
  try {
    const cookieStore = await cookies();
    cookieStore.set("access_token", "", { maxAge: -1, path: "/" });

    return NextResponse.json({ message: "Logged out" }, { status: 200 });
  } catch (e: unknown) {
    return NextResponse.json({ message: "Error" }, { status: 400 });
  }
}
