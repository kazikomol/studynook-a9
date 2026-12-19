"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FaGoogle } from "react-icons/fa";
import { authClient } from "@/lib/auth-client";

function validatePassword(password) {
  if (password.length < 6) return "Password must be at least 6 characters.";
  if (!/[A-Z]/.test(password)) return "Password must contain at least one uppercase letter.";
  if (!/[a-z]/.test(password)) return "Password must contain at least one lowercase letter.";
  return null;
}

export default function RegisterPage() {
  const router = useRouter();
  const [passwordError, setPasswordError] = useState("");
  const [formError, setFormError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const image = String(formData.get("image") || "").trim();
    const password = String(formData.get("password") || "");

    const error = validatePassword(password);
    setPasswordError(error || "");
    setFormError("");
    if (error) return;

    setIsLoading(true);
    try {
      const { data, error: signUpError } = await authClient.signUp.email({
        name,
        email,
        password,
        image,
      });
      if (signUpError) {
        const message = signUpError.message || "Failed to create account.";
        setFormError(message);
        toast.error(message);
        return;
      }
      if (data) {
        toast.success("Registration successful! Please login.");
        router.push("/login");
      }
    } catch {
      setFormError("Failed to create account.");
      toast.error("Failed to create account.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      await authClient.signIn.social({ provider: "google", callbackURL: "/" });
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
          <h1 className="text-3xl font-black text-slate-900 dark:text-white">
            Join <span className="text-blue-600">StudyNook</span>
          </h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 font-medium">
            Create your account to list and book study spaces.
          </p>
        </div>

        <form onSubmit={handleRegister} className="flex flex-col gap-5" noValidate>
          <div>
            <label htmlFor="register-name" className={labelClass}>Name</label>
            <input id="register-name" name="name" type="text" required placeholder="John Doe" className={inputClass} />
          </div>
          <div>
            <label htmlFor="register-email" className={labelClass}>Email</label>
            <input id="register-email" name="email" type="email" required placeholder="john@example.com" className={inputClass} />
          </div>
          <div>
            <label htmlFor="register-image" className={labelClass}>Photo URL</label>
            <input id="register-image" name="image" type="url" required placeholder="https://example.com/image.jpg" className={inputClass} />
          </div>
          <div>
            <label htmlFor="register-password" className={labelClass}>Password</label>
            <input
              id="register-password"
              name="password"
              type="password"
              required
              placeholder="Enter your password"
              className={inputClass}
              onChange={(e) => setPasswordError(validatePassword(e.target.value) || "")}
            />
            <p className="mt-1.5 text-xs text-slate-400">
              At least 6 characters with one uppercase and one lowercase letter.
            </p>
            {passwordError && <p className="mt-1 text-xs font-medium text-red-500">{passwordError}</p>}
          </div>
          {formError && (
            <p className="rounded-xl bg-red-50 dark:bg-red-950 px-4 py-3 text-sm font-medium text-red-600 dark:text-red-300">
              {formError}
            </p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-md shadow-blue-500/20 disabled:opacity-60"
          >
            {isLoading ? "Registering…" : "Register"}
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
            Already have an account?{" "}
            <Link href="/login" className="text-blue-600 font-bold hover:underline underline-offset-4">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
