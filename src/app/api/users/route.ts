import { axiosInstance, resolveServerApiError } from "@/lib/api";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = searchParams.get("page") || "0";
    const count = searchParams.get("count") || "10";
    const apiUrl = `/users?page=${page}&size=${count}`;

    const response = await axiosInstance.get(apiUrl);

    return NextResponse.json(response.data, { status: response.status });
  } catch (e: unknown) {
    const response = resolveServerApiError(e);
    return response;
  }
}
