"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "@/styles/(auth)/login.module.css";

export default function LoginPage() {
  const router = useRouter();

  const [token, setToken] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function login(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Login failed");
        return;
      }

      router.replace("/dashboard");
      router.refresh();
    } catch {
      setError("Connection error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={styles.loginCard}>
      <div className={styles.loginHeader}>
        <h1>Welcome Back</h1>
        <p>Sign in to access your admin dashboard</p>
      </div>

      <form onSubmit={login} className={styles.loginForm}>
        <div className={styles.formGroup}>
          <label htmlFor="token">Token</label>
          <input
            id="token"
            type="text"
            placeholder="Enter Token"
            required
            autoComplete="token"
            value={token}
            onChange={(e) => setToken(e.target.value)}
          />
        </div>

        {error && <div className={styles.errorMessage}>{error}</div>}

        <button
          type="submit"
          disabled={loading}
          className={styles.submitButton}
        >
          {loading ? (
            <span className={styles.loadingContent}>
              <span className={styles.spinner} />
              Signing in...
            </span>
          ) : (
            "Sign In"
          )}
        </button>
      </form>
    </div>
  );
}
