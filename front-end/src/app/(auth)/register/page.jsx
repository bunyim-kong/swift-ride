
"use client";

import { useState } from "react";
import Link from "next/link";
import { BusFront, Eye, EyeOff, LogIn } from "lucide-react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Authentication will be connected to the backend later.
    setMessage("Login authentication is not connected yet.");
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f5f6ec] font-sans">
      <main className="flex-1 flex items-center justify-center px-5 py-12">

        <div className="w-full max-w-[420px] bg-white border border-[#e9ece2] rounded-2xl p-7 sm:p-8 shadow-sm">
          <div className="mb-7">
            <p className="text-[11px] font-bold tracking-wide text-[#7d887e] uppercase mb-4">
              Welcome
            </p>

            <h1 className="text-[36px] sm:text-[38px] leading-tight font-bold tracking-tight text-[#123d30]">
              Sign up
            </h1>

            <p className="text-sm text-[#7d887e] mt-3 leading-relaxed">
              Create account to book seats and manage your bookings.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label
                htmlFor="name"
                className="block text-xs font-bold text-[#123d30] mb-2"
              >
                Full Name
              </label>

              <input
                id="name"
                name="name"
                type="name"
                placeholder="Your Name"
                autoComplete="name"
                required
                className="w-full h-11 px-3 rounded-lg border border-[#e9ece2] bg-white text-sm text-[#123d30] placeholder:text-[#a0a69e] outline-none focus:border-[#123d30] focus:ring-2 focus:ring-[#123d30]/10 transition-all"
              />
            </div>



            <div>
              <label
                htmlFor="email"
                className="block text-xs font-bold text-[#123d30] mb-2"
              >
                Email
              </label>

              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                required
                className="w-full h-11 px-3 rounded-lg border border-[#e9ece2] bg-white text-sm text-[#123d30] placeholder:text-[#a0a69e] outline-none focus:border-[#123d30] focus:ring-2 focus:ring-[#123d30]/10 transition-all"
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block text-xs font-bold text-[#123d30] mb-2"
              >
                Password
              </label>

              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  className="w-full h-11 px-3 pr-12 rounded-lg border border-[#e9ece2] bg-white text-sm text-[#123d30] placeholder:text-[#a0a69e] outline-none focus:border-[#123d30] focus:ring-2 focus:ring-[#123d30]/10 transition-all"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7d887e] hover:text-[#123d30] transition-colors"
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>

            {/* Message */}
            {message && (
              <p
                role="status"
                className="text-xs text-[#7d887e]"
              >
                {message}
              </p>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full h-11 rounded-full bg-[#123d30] text-white text-sm font-semibold flex items-center justify-center gap-2 hover:bg-[#1b5140] active:scale-[0.99] transition-all"
            >
              <LogIn size={16} />
              Sign up
            </button>

          </form>

          {/* Register Link */}
          <p className="mt-5 text-sm font-semibold text-[#123d30]">
            Already have account?{" "}
            <Link
              href="/login"
              className="hover:underline underline-offset-4"
            >
              Login
            </Link>
          </p>

        </div>
      </main>
    </div>
  );
}
