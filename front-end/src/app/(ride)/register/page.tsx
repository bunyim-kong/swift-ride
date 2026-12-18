import type { Metadata } from "next";
import { Suspense } from "react";
import AccountForm from "@/components/features/auth/AccountForm";

export const metadata: Metadata = { title: "Create an account" };

export default function RegisterPage() {
  return <div className="ride-container ride-page"><Suspense><AccountForm register /></Suspense></div>;
}
