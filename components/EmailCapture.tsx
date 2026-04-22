"use client";

import { useEffect, useRef, useState } from "react";

export default function EmailCapture() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const value = email.trim();
    if (!value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setError("Enter a valid email.");
      return;
    }
    try {
      const existing = JSON.parse(
        localStorage.getItem("gd_waitlist") || "[]"
      ) as string[];
      if (!existing.includes(value)) existing.push(value);
      localStorage.setItem("gd_waitlist", JSON.stringify(existing));
      localStorage.setItem("gd_waitlist_last", value);
    } catch {
      // ignore storage errors
    }
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        role="status"
        className="mt-6 rounded-xl border border-ink/10 bg-white px-5 py-4 text-[15px] text-ink"
      >
        You're on the list. We'll email <span className="font-semibold">{email}</span> when your report slot opens.
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-6" noValidate>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
        <label htmlFor="email" className="sr-only">
          Email address
        </label>
        <input
          ref={inputRef}
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@yourdomain.com"
          autoComplete="email"
          className="h-14 flex-1 rounded-xl border border-ink/15 bg-white px-4 text-[16px] text-ink outline-none placeholder:text-ink/40 transition focus:border-accent focus:ring-4 focus:ring-accent/15"
        />
        <button
          type="submit"
          className="h-14 cursor-pointer rounded-xl bg-accent px-6 text-[16px] font-semibold text-white shadow-[0_8px_24px_rgba(30,91,255,0.28)] transition duration-200 hover:brightness-110 active:scale-[0.98] focus:outline-none focus:ring-4 focus:ring-accent/25"
        >
          Build my income report
        </button>
      </div>
      <p className="mt-3 text-[13px] text-ink/55">
        Every week you wait, landlords rent your shortlist to W-2 applicants.
      </p>
      {error && (
        <p className="mt-2 text-[13px] text-red-600" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
