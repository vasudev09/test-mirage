import axios, { AxiosRequestHeaders, isAxiosError, AxiosError } from "axios";
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

const logEnabled =
  process.env.NEXT_PUBLIC_ENV === "development" && process.env.ENABLE_SERVER_LOGS === "true";

export const axiosInstance = axios.create({
  baseURL: process.env.API_URL ?? "",
  withCredentials: true,
});

axiosInstance.interceptors.request.use(
  async (config) => {
    const cookieStore = await cookies();
    const access_token = cookieStore.get("access_token")?.value;

    if (access_token) {
      config.headers.Authorization = `Bearer ${access_token}`;
    }

    if (logEnabled) {
      logApi({
        action: "Request",
        url: (config.baseURL || "") + config.url,
        body: config.data,
        method: config.method?.toUpperCase(),
        headers: config.headers,
      });
    }

    return config;
  },
  (error: AxiosError) => {
    if (logEnabled) {
      console.error("[API Request Error]", error.message);
    }
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  (response) => {
    if (logEnabled) {
      logApi({
        action: "Response",
        url: (response.config.baseURL || "") + response.config.url,
        body: response.data,
        method: response.config.method?.toUpperCase(),
        status: response.status,
      });
    }
    return response;
  },
  (error: AxiosError) => {
    if (error.response && error.config) {
      if (logEnabled) {
        logApi({
          action: "Response",
          url: error.config.url ?? "",
          body: error.response.data,
          status: error.response.status,
        });
      }
    } else {
      if (logEnabled) {
        console.error("[API Response Error]", error.message);
      }
    }
    return Promise.reject(error);
  }
);

type LogApiInput<TBody = unknown> = {
  action: "Request" | "Response";
  url: string;
  body: TBody;
  method?: string;
  headers?: AxiosRequestHeaders | Record<string, string | number | boolean>;
  status?: number;
};

const logApi = <TBody = unknown>({
  action,
  url,
  body,
  method,
  headers,
  status,
}: LogApiInput<TBody>): void => {
  const time = new Date().toLocaleTimeString("en-IN", {
    hour12: false,
    timeZone: "Asia/Kolkata",
  });

  console.log(
    `\n[${time}] API: ${action} ${method ? `[${method}]` : ""}${
      status ? ` [${status}]` : ""
    } \x1b[38;2;30;135;200m${url}\x1b[0m`
  );
  if (headers) {
    console.log(`[${time}] API: Headers:`, JSON.stringify(headers));
  }
  if (body !== undefined) {
    console.log(`[${time}] API: ${action} Body:`, JSON.stringify(body));
  }
};

export function resolveServerApiError(e: unknown) {
  let message = "An unexpected error occurred.";
  let statusCode = 500;

  if (isAxiosError(e)) {
    statusCode = e.response?.status || 500;
    message = e.response?.data?.message || e.message || message;

    if (statusCode === 401) {
      const response = NextResponse.json({ message }, { status: 401 });
      response.cookies.set("access_token", "", { path: "/", maxAge: -1 });
      return response;
    }
  } else if (e instanceof Error) {
    message = e.message || message;
  }

  return NextResponse.json({ message }, { status: statusCode });
}

export function resolveApiError(e: unknown) {}
