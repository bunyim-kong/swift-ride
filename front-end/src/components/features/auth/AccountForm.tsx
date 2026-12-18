"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import type { FormEvent } from "react";
import { api, errorMessage } from "@/services/api-client";
import type { Account } from "@/services/bookings.service";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import SignInForm from "./SignInForm";

function accountDestination(value: string | null) {
  if (!value) return "/bookings";
  try {
    const app = "https://swiftride.test";
    const target = new URL(value, app);
    const allowed = /^\/(bookings|admin|trips\/\d+)$/.test(target.pathname);
    return target.origin === app && allowed ? target.pathname + target.search : "/bookings";
  } catch {
    return "/bookings";
  }
}

export default function AccountForm({ register = false }: { register?: boolean }) {
  const router = useRouter();
  const next = accountDestination(useSearchParams().get("next"));
  const query = `?next=${encodeURIComponent(next)}`;
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function submit(details: { email: string; password: string; name?: string; phoneNumber?: string }) {
    setError("");
    setPending(true);
    try {
      await api<Account>(register ? "/users" : "/session", { method: "POST", body: JSON.stringify(details) });
      window.dispatchEvent(new Event("swiftride-session"));
      router.replace(next);
    } catch (failure) {
      setError(errorMessage(failure));
      setPending(false);
    }
  }

  function registerAccount(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    void submit({
      name: String(values.get("name")).trim(),
      email: String(values.get("email")).trim(),
      phoneNumber: String(values.get("phoneNumber")).trim(),
      password: String(values.get("password")),
    });
  }

  if (!register) {
    return <SignInForm registerHref={`/register${query}`} pending={pending} error={error} onSignIn={(details) => void submit(details)} />;
  }

  return (
    <form onSubmit={registerAccount} className="mx-auto grid w-full max-w-[480px] gap-5 rounded-[18px] border border-ride-border bg-white p-6 sm:p-10">
      <p className="text-xs font-semibold text-ride-muted uppercase">New traveller</p>
      <h1 className="text-4xl font-bold tracking-tight">Create an account</h1>
      <p className="text-ride-muted">Register to reserve a seat and keep your tickets in one place.</p>
      <Input label="Full name" name="name" autoComplete="name" maxLength={100} required />
      <Input label="Email" name="email" type="email" autoComplete="email" maxLength={254} required />
      <Input label="Phone number" name="phoneNumber" type="tel" autoComplete="tel" maxLength={30} required />
      <Input label="Password" name="password" type="password" autoComplete="new-password" minLength={8} required />
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <Button type="submit" className="min-h-[50px]" disabled={pending}>{pending ? "Creating account…" : "Create account"}</Button>
      <p className="text-sm font-semibold">Already registered? <Link href={`/sign-in${query}`} className="hover:underline">Sign in</Link></p>
    </form>
  );
}
