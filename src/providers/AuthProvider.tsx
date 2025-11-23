"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Auth, User } from "@/types/auth";

const AuthContext = createContext<Auth>({
  loggedIn: false,
  user: null,
});

export function AuthProvider({ children, auth }: { children: React.ReactNode; auth: Auth }) {
  const [loggedIn, setLoggedIn] = useState(auth.loggedIn);
  const [user, setUser] = useState<User | null>(auth.user);

  useEffect(() => {
    setLoggedIn(auth.loggedIn);
    setUser(auth.user);
  }, [auth]);

  return <AuthContext.Provider value={{ user, loggedIn }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
