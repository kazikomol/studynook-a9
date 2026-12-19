"use client";
import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { FaGoogle } from "react-icons/fa";
import { authClient } from "@/lib/auth-client";

function validatePassword(password) {
  if (password.length < 6) return "Password must be at least 6 characters.";
  if (!/[A-Z]/.test(password)) return "Password must contain at least one uppercase letter.";
  if (!/[a-z]/.test(password)) return "Password must contain at least one lowercase letter.";
  return null;
}

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/";
  const [passwordError, setPasswordError] = useState("");
  const [formError, setFormError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = String(formData.get("email") || "").trim();
    const password = String(formData.get("password") || "");

    const error = validatePassword(password);
    setPasswordError(error || "");
    setFormError("");
    if (error) return;

    setIsLoading(true);
    try {
      const { data, error: signInError } = await authClient.signIn.email({
        email,
        password,
        callbackURL: callbackUrl,
      });
      if (signInError) {
        const message = "Invalid email or password";
        setFormError(message);
        toast.error(message);
        return;
      }
      if (data) {
        toast.success("Logged in successfully");
        router.push(callbackUrl);
        router.refresh();
      }
    } catch {
      setFormError("Invalid email or password");
      toast.error("Invalid email or password");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      await authClient.signIn.social({ provider: "google", callbackURL: callbackUrl });
    } catch {
      toast.error("Failed to initiate Google sign-in");
    }
  };

  const inputClass =
    "w-full h-12 px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/10";
  const labelClass = "block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1.5";

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md p-8 sm:p-10 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl rounded-3xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Welcome Back</h1>
          <p className="mt-2 text-sm font-medium text-slate-500 dark:text-slate-400">
            Start your study room booking with StudyNook.
          </p>
        </div>

        <form onSubmit={onSubmit} className="flex flex-col gap-5" noValidate>
          <div>
            <label htmlFor="login-email" className={labelClass}>Email</label>
            <input id="login-email" name="email" type="email" required placeholder="john@example.com" className={inputClass} />
          </div>
          <div>
            <label htmlFor="login-password" className={labelClass}>Password</label>
            <input
              id="login-password"
              name="password"
              type="password"
              required
              placeholder="Enter your password"
              className={inputClass}
              onChange={(e) => setPasswordError(validatePassword(e.target.value) || "")}
            />
            {passwordError && <p className="mt-1.5 text-xs font-medium text-red-500">{passwordError}</p>}
          </div>
          {formError && (
            <p className="rounded-xl bg-red-50 dark:bg-red-950 px-4 py-3 text-sm font-medium text-red-600 dark:text-red-300">
              {formError}
            </p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-md shadow-blue-500/20 disabled:opacity-60"
          >
            {isLoading ? "Logging in…" : "Login"}
          </button>

          <div className="relative flex items-center justify-center my-1">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200 dark:border-slate-700" />
            </div>
            <span className="relative bg-white dark:bg-slate-900 px-3 text-xs font-semibold uppercase text-slate-400 tracking-wider">
              Or continue with
            </span>
          </div>

          <button
            type="button"
            onClick={handleGoogleSignIn}
            className="w-full h-12 font-semibold rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-center gap-3 text-slate-700 dark:text-slate-200"
          >
            <FaGoogle className="text-red-500 text-lg" />
            Continue with Google
          </button>
        </form>

        <div className="text-center mt-8 pt-4 border-t border-slate-100 dark:border-slate-800">
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="text-blue-600 font-bold hover:underline underline-offset-4">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh] flex items-center justify-center"><div className="h-12 w-12 rounded-full border-4 border-blue-200 border-t-blue-600 animate-spin" /></div>}>
      <LoginForm />
    </Suspense>
  );
}
