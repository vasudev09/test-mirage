import { axiosInstance, resolveServerApiError } from "@/lib/api";
import { NextResponse } from "next/server";

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    if (!id) {
      throw new Error("No id found");
    }

    const apiUrl = `/users/${id}`;
    const response = await axiosInstance.get(apiUrl);

    return NextResponse.json(response.data, { status: response.status });
  } catch (e: unknown) {
    const response = resolveServerApiError(e);
    return response;
  }
}
