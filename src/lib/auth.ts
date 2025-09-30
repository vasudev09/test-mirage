import { Auth, User } from "@/types/auth";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

// session management on server side
export const getAuth = async (): Promise<Auth> => {
  let auth: Auth = {
    loggedIn: false,
    user: null,
  };
  const cookieStore = await cookies();
  const access_token = cookieStore.get("access_token")?.value;
  if (access_token) {
    const user = getDecodedToken(access_token);
    if (user) {
      auth = {
        loggedIn: true,
        user: user as User,
      };
    }
  }

  return auth;
};

export const getDecodedToken = (token: string) => {
  try {
    const secret = Buffer.from(process.env.JWT_SECRET ?? "", "base64");
    const decoded = jwt.verify(token, secret);
    if (!decoded) {
      throw new Error("Invalid token");
    }
    return decoded;
  } catch (e: unknown) {
    return null;
  }
};
