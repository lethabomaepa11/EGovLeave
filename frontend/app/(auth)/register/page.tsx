"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthAction, useAuthState } from "@/providers/auth-provider";
import { useStyles } from "./styles/style";

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuthAction();
  const { isPending, isError, isAuthenticated } = useAuthState();
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [userName, setUserName] = useState("");
  const [emailAddress, setEmailAddress] = useState("");
  const [password, setPassword] = useState("");
  const { styles } = useStyles();

  useEffect(() => {
    if (isAuthenticated) router.replace("/dashboard");
  }, [isAuthenticated, router]);

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    await register({
      name: name.trim(),
      surname: surname.trim(),
      userName: userName.trim(),
      emailAddress: emailAddress.trim(),
      password,
    });
  };

  return (
    <main className={styles.page}>
      <form onSubmit={onSubmit} className={styles.form}>
        <div>
          <h1 className={styles.heading}>Create account</h1>
          <p className={styles.subheading}>Register to access GovLeave.</p>
        </div>
        <label className={styles.field}>
          First name
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            type="text"
            required
            className={styles.input}
          />
        </label>
        <label className={styles.field}>
          Surname
          <input
            value={surname}
            onChange={(event) => setSurname(event.target.value)}
            type="text"
            required
            className={styles.input}
          />
        </label>
        <label className={styles.field}>
          Username
          <input
            value={userName}
            onChange={(event) => setUserName(event.target.value)}
            type="text"
            required
            className={styles.input}
          />
        </label>
        <label className={styles.field}>
          Email
          <input
            value={emailAddress}
            onChange={(event) => setEmailAddress(event.target.value)}
            type="email"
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
            Registration failed. Please try again.
          </p>
        )}
        <button type="submit" disabled={isPending} className={styles.primaryButton}>
          {isPending ? "Creating account..." : "Create account"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/login")}
          className={styles.secondaryButton}
        >
          Back to login
        </button>
      </form>
    </main>
  );
}
