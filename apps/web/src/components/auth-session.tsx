"use client";

import { useState } from "react";
import { Form } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import {
  useGetSessionQuery,
  useLoginMutation,
  useLogoutMutation,
  useSignupMutation,
} from "@/store/api";

export function AuthSession() {
  const { t } = useTranslation("settings");
  const { data: session, isError } = useGetSessionQuery();
  const [login, { isLoading: isLoggingIn, error: loginError }] = useLoginMutation();
  const [signup, { isLoading: isSigningUp, error: signupError }] = useSignupMutation();
  const [logout, { isLoading: isLoggingOut }] = useLogoutMutation();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");

  if (session?.data) {
    return (
      <section className="panel auth-session" aria-labelledby="auth-session-title">
        <div>
          <p className="eyebrow">{t("auth.account")}</p>
          <h2 id="auth-session-title">{session.data.displayName}</h2>
          <p>{session.data.email}</p>
        </div>
        <button
          className="button button--secondary"
          type="button"
          disabled={isLoggingOut}
          onClick={() => void logout()}
        >
          {t("auth.logout")}
        </button>
      </section>
    );
  }

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (mode === "login") {
      await login({ email, password }).unwrap();
    } else {
      await signup(displayName ? { email, password, displayName } : { email, password }).unwrap();
    }
  };

  return (
    <section className="panel auth-session" aria-labelledby="auth-session-title">
      <div>
        <p className="eyebrow">{t("auth.account")}</p>
        <h2 id="auth-session-title">{mode === "login" ? t("auth.login") : t("auth.signup")}</h2>
      </div>
      <Form onSubmit={(event) => void submit(event)}>
        {mode === "signup" && (
          <Form.Group controlId="auth-display-name">
            <Form.Label>{t("auth.displayName")}</Form.Label>
            <Form.Control
              value={displayName}
              maxLength={100}
              onChange={(event) => setDisplayName(event.target.value)}
            />
          </Form.Group>
        )}
        <Form.Group controlId="auth-email">
          <Form.Label>{t("auth.email")}</Form.Label>
          <Form.Control
            type="email"
            value={email}
            autoComplete="email"
            required
            onChange={(event) => setEmail(event.target.value)}
          />
        </Form.Group>
        <Form.Group controlId="auth-password">
          <Form.Label>{t("auth.password")}</Form.Label>
          <Form.Control
            type="password"
            value={password}
            autoComplete={mode === "login" ? "current-password" : "new-password"}
            minLength={8}
            maxLength={128}
            required
            onChange={(event) => setPassword(event.target.value)}
          />
        </Form.Group>
        {(loginError || signupError || isError) && (
          <p className="state-message state-message--error" role="alert">
            {t("auth.error")}
          </p>
        )}
        <div className="auth-session__actions">
          <button
            className="button button--primary"
            type="submit"
            disabled={isLoggingIn || isSigningUp}
          >
            {mode === "login" ? t("auth.submitLogin") : t("auth.submitSignup")}
          </button>
          <button
            className="button button--secondary"
            type="button"
            onClick={() => setMode(mode === "login" ? "signup" : "login")}
          >
            {mode === "login" ? t("auth.switchSignup") : t("auth.switchLogin")}
          </button>
        </div>
      </Form>
    </section>
  );
}
