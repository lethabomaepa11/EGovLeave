"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthAction, useAuthState } from "@/providers/auth-provider";
import { useStyles } from "./styles/style";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuthAction();
  const { isPending, isError, isAuthenticated } = useAuthState();
  const [userNameOrEmailAddress, setUserNameOrEmailAddress] = useState("");
  const [password, setPassword] = useState("");
  const { styles } = useStyles();

  useEffect(() => {
    if (isAuthenticated) router.replace("/dashboard");
  }, [isAuthenticated, router]);

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    await login(userNameOrEmailAddress.trim(), password);
  };

  return (
    <main className={styles.page}>
      <form onSubmit={onSubmit} className={styles.form}>
        <div>
          <h1 className={styles.heading}>Sign in</h1>
          <p className={styles.subheading}>
            Use your GovLeave account details.
          </p>
        </div>
        <label className={styles.field}>
          Username or Email
          <input
            value={userNameOrEmailAddress}
            onChange={(event) => setUserNameOrEmailAddress(event.target.value)}
            type="text"
            required
            className={styles.input}
          />
        </label>
        <label className={styles.field}>
          Password
          <input
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            type="password"
            required
            className={styles.input}
          />
        </label>
        {isError && (
          <p className={styles.error}>
            Login failed. Check your credentials and try again.
          </p>
        )}
        <button type="submit" disabled={isPending} className={styles.primaryButton}>
          {isPending ? "Signing in..." : "Sign in"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/register")}
          className={styles.secondaryButton}
        >
          Create account
        </button>
      </form>
    </main>
  );
}
