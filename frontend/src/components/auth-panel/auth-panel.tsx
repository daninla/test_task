"use client";

import { useState, type SubmitEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { login, register, type Credentials } from "@/features/auth/api/auth";
import { saveSession } from "@/lib/auth/session";
import styles from "./auth-panel.module.css";

export default function AuthPanel() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [errorText, setErrorText] = useState("");
  const auth = useMutation({
    mutationFn: (credentials: Credentials) =>
      mode === "login" ? login(credentials) : register(credentials),
    onSuccess: ({ token, user }) => saveSession(token, user),
    onError: (error: Error) => setErrorText(error.message),
  });

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorText("");
    const values = new FormData(event.currentTarget);
    auth.mutate({
      email: String(values.get("email")),
      password: String(values.get("password")),
    });
  }

  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <h1>
          {mode === "login" ? "Вітаємо знову" : "Створити обліковий запис"}
        </h1>
        <p className={styles.lead}>Увійдіть, щоб керувати своїми завданнями.</p>
        <form className={styles.form} onSubmit={submit}>
          <label>
            Електронна пошта
            <input
              name="email"
              type="email"
              placeholder="name@example.com"
              autoComplete="email"
              required
            />
          </label>
          <label>
            Пароль
            <input
              name="password"
              type="password"
              placeholder="Введіть пароль"
              minLength={mode === "register" ? 6 : 1}
              autoComplete={
                mode === "login" ? "current-password" : "new-password"
              }
              required
            />
          </label>
          {errorText && (
            <p className={styles.error} role="alert">
              {errorText}
            </p>
          )}
          <button
            className={`button button-primary ${styles.fullWidth}`}
            disabled={auth.isPending}
          >
            {auth.isPending
              ? "Зачекайте…"
              : mode === "login"
                ? "Увійти"
                : "Зареєструватися"}
          </button>
        </form>
        <p className={styles.switch}>
          {mode === "login"
            ? "Ще не маєте облікового запису?"
            : "Вже маєте обліковий запис?"}{" "}
          <button
            type="button"
            onClick={() => {
              setMode(mode === "login" ? "register" : "login");
              setErrorText("");
            }}
          >
            {mode === "login" ? "Зареєструватися" : "Увійти"}
          </button>
        </p>
      </section>
    </main>
  );
}
