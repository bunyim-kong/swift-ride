"use client";

import Link from "next/link";
import type { FormEvent } from "react";
import Button from "../../ui/Button";
import Input from "../../ui/Input";
import { SearchMark } from "../../ui/RideUI";

type SignInFormProps = {
  registerHref?: string;
  pending?: boolean;
  error?: string;
  onSignIn: (credentials: { email: string; password: string }) => void;
};

export default function SignInForm({ registerHref = "/register", pending, error, onSignIn }: SignInFormProps) {
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);

    onSignIn({
      email: String(form.get("email") ?? "").trim(),
      password: String(form.get("password") ?? ""),
    });
  }

  return (
    <form onSubmit={submit} className="mx-auto grid w-full max-w-[480px] gap-5 rounded-[18px] border border-ride-border bg-white p-6 sm:p-10">
      <p className="text-xs font-semibold text-ride-muted uppercase">Welcome back</p>
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Sign in</h1>
      <p className="text-ride-muted">Sign in to reserve seats and manage your bookings.</p>
      <Input label="Email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
      <Input label="Password" name="password" type="password" autoComplete="current-password" placeholder="••••••••" required />
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <Button type="submit" disabled={pending} className="min-h-[50px] gap-2"><SearchMark />{pending ? "Signing in…" : "Sign in"}</Button>
      {registerHref && (
        <p className="text-sm font-semibold">New traveller? <Link href={registerHref} className="hover:underline">Create an account</Link></p>
      )}
    </form>
  );
}
