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
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const ok = loginAdmin(email, password);
    if (!ok) {
      setError(
        "Invalid Timekeeper credentials. Use admin@tantrautsav.in / pitchcraft2026."
      );
    }
  };

  const handleQuickFill = () => {
    setEmail("admin@tantrautsav.in");
    setPassword("pitchcraft2026");
    setError("");
  };

  return (
    <div className="flex flex-1 items-center justify-center px-4 py-14 sm:py-20">
      <div className="relative w-full max-w-md rounded-xl border border-[#D4A843]/40 bg-[#0F1420]/95 p-6 pt-10 shadow-[0_24px_70px_rgba(0,0,0,0.9),0_0_32px_rgba(56,189,248,0.08)] backdrop-blur-md sm:p-8 sm:pt-11">
        {/* Overlapping Crimson Lock Emblem */}
        <div className="absolute -top-6 left-1/2 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#D4A843]/50 bg-[#991B1B] text-[#FEE2E2] shadow-[0_6px_20px_rgba(185,28,28,0.45)]">
          <Lock className="h-5 w-5" />
        </div>

        {/* Back to Problem Timeline */}
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-wider text-[#94A3B8] transition-colors hover:text-[#38BDF8]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>BACK TO PROBLEM TIMELINE</span>
        </Link>

        {/* Headings */}
        <div className="mt-5 text-center">
          <p className="font-mono text-[10px] font-semibold tracking-[0.2em] text-[#38BDF8] uppercase">
            PITCH CRAFT 2026 • 1-HOUR SPRINT
          </p>
          <h1 className="mt-2 font-serif text-2xl font-extrabold tracking-wide text-[#D4A843] italic uppercase sm:text-[26px]">
            TIMEKEEPER&apos;S LOG LOGIN
          </h1>
          <p className="mt-1.5 text-xs text-[#94A3B8] sm:text-sm">
            Admin portal to manage the 15 Problem Statements
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="block font-mono text-[11px] font-semibold tracking-wider text-[#CBD5E1] uppercase"
            >
              USER ID / EMAIL
            </label>
            <div className="relative mt-1.5">
              <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#D4A843]" />
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@tantrautsav.in"
                className="w-full rounded-md border border-[#D4A843]/35 bg-[#07090E] py-2.5 pl-9 pr-3 text-sm text-[#F8FAFC] placeholder-[#475569] transition-colors focus:border-[#38BDF8] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block font-mono text-[11px] font-semibold tracking-wider text-[#CBD5E1] uppercase"
            >
              PASSWORD
            </label>
            <div className="relative mt-1.5">
              <KeyRound className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#D4A843]" />
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full rounded-md border border-[#D4A843]/35 bg-[#07090E] py-2.5 pl-9 pr-10 text-sm text-[#F8FAFC] placeholder-[#475569] transition-colors focus:border-[#38BDF8] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer p-1 text-[#64748B] hover:text-[#38BDF8]"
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
            <div className="rounded-md border border-[#EF4444]/50 bg-[#991B1B]/20 px-3 py-2 text-xs text-[#FCA5A5]">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#D4A843] px-4 py-3 font-mono text-xs font-bold tracking-wider text-[#07090E] uppercase shadow-[0_6px_22px_rgba(212,168,67,0.3)] transition-colors hover:bg-[#F59E0B]"
          >
            <ShieldCheck className="h-4 w-4" />
            <span>ENTER TIMEKEEPER&apos;S CONTROL ROOM</span>
          </button>
        </form>

        {/* Subtle testing hint */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-md border border-[#D4A843]/25 bg-[#07090E] px-3 py-2 font-mono text-[11px] text-[#64748B]">
          <span>
            Demo:{" "}
            <span className="text-[#94A3B8]">admin@tantrautsav.in</span> /{" "}
            <span className="text-[#94A3B8]">pitchcraft2026</span>
          </span>
          <button
            type="button"
            onClick={handleQuickFill}
            className="cursor-pointer font-semibold text-[#38BDF8] underline-offset-2 hover:underline"
          >
            Auto-fill
          </button>
        </div>
      </div>
    </div>
  );
}
