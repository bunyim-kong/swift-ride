import type { Metadata } from "next";
import { Suspense } from "react";
import AccountForm from "@/components/features/auth/AccountForm";

export const metadata: Metadata = { title: "Sign in" };

export default function SignInPage() {
  return <div className="ride-container ride-page"><Suspense><AccountForm /></Suspense></div>;
}
