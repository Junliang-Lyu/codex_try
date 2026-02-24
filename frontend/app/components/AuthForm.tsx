"use client";

import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";

type Mode = "login" | "register";

type AuthFormProps = {
  mode: Mode;
};

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000";

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function AuthForm({ mode }: AuthFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isRegister = mode === "register";
  const pageTitle = useMemo(() => (isRegister ? "Register" : "Login"), [isRegister]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!email || !password) {
      setError("Email and password are required.");
      return;
    }
    if (!validateEmail(email)) {
      setError("Please enter a valid email.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (isRegister && password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setIsSubmitting(true);
    try {
      const endpoint = isRegister ? "/api/auth/register" : "/api/auth/login";
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });
      const data = (await response.json()) as { token?: string; message?: string };

      if (!response.ok) {
        setError(data.message ?? "Request failed. Please try again.");
        return;
      }
      if (!data.token) {
        setError("Unexpected server response: token missing.");
        return;
      }

      localStorage.setItem("auth_token", data.token);
      setSuccess("Success. Token saved to localStorage.");
    } catch {
      setError("Network error. Make sure backend server is running.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md items-center px-4">
      <div className="w-full rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
        <h1 className="mb-6 text-2xl font-semibold text-zinc-900">{pageTitle}</h1>
        <form className="space-y-4" onSubmit={onSubmit}>
          <div>
            <label className="mb-1 block text-sm text-zinc-700" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-md border border-zinc-300 px-3 py-2 outline-none ring-0 focus:border-zinc-500"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm text-zinc-700" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-md border border-zinc-300 px-3 py-2 outline-none ring-0 focus:border-zinc-500"
              placeholder="At least 6 characters"
            />
          </div>

          {isRegister && (
            <div>
              <label className="mb-1 block text-sm text-zinc-700" htmlFor="confirmPassword">
                Confirm Password
              </label>
              <input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full rounded-md border border-zinc-300 px-3 py-2 outline-none ring-0 focus:border-zinc-500"
                placeholder="Repeat your password"
              />
            </div>
          )}

          {error && <p className="text-sm text-red-600">{error}</p>}
          {success && <p className="text-sm text-emerald-600">{success}</p>}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700 disabled:cursor-not-allowed disabled:bg-zinc-500"
          >
            {isSubmitting ? "Submitting..." : isRegister ? "Register" : "Login"}
          </button>
        </form>

        <div className="mt-4 text-sm text-zinc-700">
          {isRegister ? "Already have an account?" : "No account yet?"}{" "}
          <Link className="text-zinc-900 underline" href={isRegister ? "/login" : "/register"}>
            {isRegister ? "Go to login" : "Go to register"}
          </Link>
        </div>
      </div>
    </main>
  );
}
