"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  ShieldCheck,
  User,
} from "lucide-react";
import { useAppStore } from "@/components/AppProviders";

export function AdminLoginView() {
  const { loginAdmin } = useAppStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    const result = await loginAdmin(email, password);
    setSubmitting(false);
    if (!result.ok) {
      setError(result.error || "Invalid Timekeeper credentials.");
    }
  };

  return (
    <div className="flex flex-1 items-center justify-center px-4 py-14 sm:py-20">
      <div
        className="relative w-full max-w-md rounded-xl border border-[var(--chrono-border-strong)] bg-[var(--chrono-surface)] p-6 pt-10 backdrop-blur-md sm:p-8 sm:pt-11"
        style={{ boxShadow: "var(--chrono-shadow)" }}
      >
        {/* Overlapping Crimson Lock Emblem */}
        <div className="absolute -top-6 left-1/2 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[var(--chrono-border-strong)] bg-[#991B1B] text-[#FEE2E2] shadow-[0_6px_20px_rgba(185,28,28,0.45)]">
          <Lock className="h-5 w-5" />
        </div>

        {/* Back to Problem Timeline */}
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-wider text-[var(--chrono-muted)] transition-colors hover:text-[var(--chrono-cyan-text)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>BACK TO PROBLEM TIMELINE</span>
        </Link>

        {/* Headings */}
        <div className="mt-5 text-center">
          <p className="font-mono text-[10px] font-semibold tracking-[0.2em] text-[var(--chrono-cyan-text)] uppercase">
            PITCH CRAFT 2026 • 1-HOUR SPRINT
          </p>
          <h1 className="mt-2 font-serif text-2xl font-extrabold tracking-wide text-[var(--chrono-brass)] italic uppercase sm:text-[26px]">
            TIMEKEEPER&apos;S LOG LOGIN
          </h1>
          <p className="mt-1.5 text-xs text-[var(--chrono-muted)] sm:text-sm">
            Organizer portal to control the live sprint clock &amp; 10 Problem
            Statements
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="block font-mono text-[11px] font-semibold tracking-wider text-[var(--chrono-text-soft)] uppercase"
            >
              USER ID / EMAIL
            </label>
            <div className="relative mt-1.5">
              <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--chrono-brass)]" />
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter Timekeeper email"
                className="w-full rounded-md border border-[var(--chrono-border)] bg-[var(--chrono-panel)] py-2.5 pl-9 pr-3 text-sm text-[var(--chrono-text)] placeholder-[var(--chrono-dim)] transition-colors focus:border-[var(--chrono-cyan)] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block font-mono text-[11px] font-semibold tracking-wider text-[var(--chrono-text-soft)] uppercase"
            >
              PASSWORD
            </label>
            <div className="relative mt-1.5">
              <KeyRound className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--chrono-brass)]" />
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full rounded-md border border-[var(--chrono-border)] bg-[var(--chrono-panel)] py-2.5 pl-9 pr-10 text-sm text-[var(--chrono-text)] placeholder-[var(--chrono-dim)] transition-colors focus:border-[var(--chrono-cyan)] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer p-1 text-[var(--chrono-dim)] hover:text-[var(--chrono-cyan)]"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {error && (
            <div className="rounded-md border border-[var(--chrono-danger-border)] bg-[var(--chrono-danger-bg)] px-3 py-2 text-xs text-[var(--chrono-danger-title)]">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[var(--chrono-brass-btn-bg)] px-4 py-3 font-mono text-xs font-bold tracking-wider text-[var(--chrono-brass-btn-text)] uppercase shadow-md transition-colors hover:bg-[var(--chrono-brass-btn-hover)] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <ShieldCheck className="h-4 w-4" />
            <span>
              {submitting
                ? "AUTHENTICATING..."
                : "ENTER TIMEKEEPER'S CONTROL ROOM"}
            </span>
          </button>
        </form>

        <div className="mt-5 rounded-md border border-[var(--chrono-border-subtle)] bg-[var(--chrono-panel)] px-3 py-2 text-center font-mono text-[11px] text-[var(--chrono-dim)]">
          Authorized Tantra Utsav Pitch Craft Timekeepers only.
        </div>
      </div>
    </div>
  );
}
