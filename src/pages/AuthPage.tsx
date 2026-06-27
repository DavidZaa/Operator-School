import { useState } from "react";

import { useAuth } from "@/context/AuthContext";
import { roleLabels } from "@/domain/labels";
import type { UserRole } from "@/domain/schemas";

const roles = Object.keys(roleLabels) as UserRole[];

export function AuthPage() {
  const { user, login, signup } = useAuth();
  const [mode, setMode] = useState<"signup" | "login">("signup");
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
        setMessage("Signup complete. Run the diagnostic next.");
      } else {
        await login(email, password);
        setMessage("Login complete. Your workspace is ready.");
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Authentication failed.");
    }
  }

  return (
    <section className="auth-layout">
      <div>
        <p className="eyebrow">Auth and roles</p>
        <h1>Sign up as the learner, owner, manager, or instructor you actually are.</h1>
        <p>
          The MVP supports role-aware onboarding, team dashboards, admin views, and payments-ready plan selection. Use the demo credentials for the fastest walkthrough.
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
