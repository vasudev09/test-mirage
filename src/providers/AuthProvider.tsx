"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Auth, User } from "@/types/auth";

interface AuthContextType {
  user: User | null;
  loggedIn: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loggedIn: false,
});

export function AuthProvider({ children, auth }: { children: React.ReactNode; auth: Auth }) {
  const [loggedIn, setLoggedIn] = useState(auth.loggedIn);
  const [authUser, setAuthUser] = useState<User | null>(auth.user);

  useEffect(() => {
    setLoggedIn(auth.loggedIn);
    setAuthUser(auth.user);
  }, [auth]);

  return (
    <AuthContext.Provider value={{ user: authUser, loggedIn }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
