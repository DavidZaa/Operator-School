import { useState } from "react";

import { useAuth } from "@/context/AuthContext";
import { roleLabels } from "@/domain/labels";
import type { UserRole } from "@/domain/schemas";

const roles = Object.keys(roleLabels) as UserRole[];

export function AuthPage() {
  const { user, login, signup } = useAuth();
  const [mode, setMode] = useState<"signup" | "login">("login");
  const [name, setName] = useState("New Operator");
  const [email, setEmail] = useState("demo@aioperatorschool.com");
  const [password, setPassword] = useState("operator123");
  const [role, setRole] = useState<UserRole>("individual");
  const [message, setMessage] = useState("Demo login is preloaded for fast evaluation.");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      if (mode === "signup") {
        await signup({ name, email, password, role });
        setMessage("Signup complete. Opening your learner home.");
      } else {
        await login(email, password);
        setMessage("Login complete. Opening your learner home.");
      }
      window.location.hash = "/";
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Authentication failed.");
    }
  }

  return (
    <section className="auth-layout">
      <div>
        <p className="eyebrow">AI Operator School</p>
        <h1>Log in and start learning AI by doing the work.</h1>
        <p>
          Your home page is a learning workspace: courses, modules, short lessons, practices, progress, and applied projects when you are ready.
        </p>
        <div className="signed-in-panel">
          <span>Current user</span>
          <strong>{user?.name ?? "Not signed in"}</strong>
          <small>{user?.email ?? "Create an account to begin"}</small>
        </div>
      </div>
      <form className="form-panel" onSubmit={handleSubmit}>
        <div className="segmented-control">
          <button className={mode === "signup" ? "active" : ""} onClick={() => setMode("signup")} type="button">
            Sign up
          </button>
          <button className={mode === "login" ? "active" : ""} onClick={() => setMode("login")} type="button">
            Login
          </button>
        </div>
        {mode === "signup" ? (
          <label>
            Name
            <input onChange={(event) => setName(event.target.value)} value={name} />
          </label>
        ) : null}
        <label>
          Email
          <input onChange={(event) => setEmail(event.target.value)} type="email" value={email} />
        </label>
        <label>
          Password
          <input onChange={(event) => setPassword(event.target.value)} type="password" value={password} />
        </label>
        {mode === "signup" ? (
          <label>
            Role
            <select onChange={(event) => setRole(event.target.value as UserRole)} value={role}>
              {roles.map((roleOption) => (
                <option key={roleOption} value={roleOption}>
                  {roleLabels[roleOption]}
                </option>
              ))}
            </select>
          </label>
        ) : null}
        <button className="primary-button" type="submit">
          {mode === "signup" ? "Create account" : "Log in"}
        </button>
        <p className="form-message">{message}</p>
      </form>
    </section>
  );
}
