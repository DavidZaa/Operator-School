import { createContext, useContext, useState, type ReactNode } from "react";

import type { User, UserRole } from "@/domain/schemas";

type AuthContextValue = {
  user: User | null;
  signup: (input: SignupInput) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
};

type SignupInput = {
  name: string;
  email: string;
  password: string;
  role: UserRole;
};

const demoUser: User = {
  id: "demo-local",
  name: "Demo Operator",
  email: "demo@aioperatorschool.com",
  role: "team_admin",
  plan: "team",
  teamId: "team_operator_hq",
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const stored = window.localStorage.getItem("aos_user");
    return stored === null ? demoUser : (JSON.parse(stored) as User);
  });

  async function signup(input: SignupInput) {
    const response = await fetch("/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(input),
    });

    if (!response.ok) {
      throw new Error("Signup failed. Try the demo login or start the API server.");
    }

    const payload = (await response.json()) as { user: User };
    setStoredUser(payload.user);
  }

  async function login(email: string, password: string) {
    if (email === demoUser.email && password === "operator123") {
      setStoredUser(demoUser);
      return;
    }

    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      throw new Error("Invalid login. Demo credentials: demo@aioperatorschool.com / operator123");
    }

    const payload = (await response.json()) as { user: User };
    setStoredUser(payload.user);
  }

  function logout() {
    window.localStorage.removeItem("aos_user");
    setUser(null);
  }

  function setStoredUser(nextUser: User) {
    window.localStorage.setItem("aos_user", JSON.stringify(nextUser));
    setUser(nextUser);
  }

  return <AuthContext.Provider value={{ user, signup, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);

  if (value === null) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return value;
}
