"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Compass, Layers, Moon, ScrollText, Shield, Sun } from "lucide-react";
import { useAppStore } from "@/components/AppProviders";

export function ChronometerEmblem({
  className = "h-10 w-10",
}: {
  className?: string;
}) {
  return (
    <div
      className={`relative flex shrink-0 items-center justify-center rounded-full border border-[var(--chrono-border-strong)] bg-[var(--chrono-panel-alt)] shadow-[0_0_18px_var(--chrono-cyan-soft)] ${className}`}
    >
      <svg
        viewBox="0 0 40 40"
        className="h-7 w-7 text-[var(--chrono-brass)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="20" cy="21" r="13" stroke="currentColor" strokeWidth="1.5" />
        <circle
          cx="20"
          cy="21"
          r="9.5"
          stroke="var(--chrono-cyan)"
          strokeOpacity="0.75"
          strokeWidth="0.9"
          strokeDasharray="2 2.5"
        />
        <path
          d="M17 4.5H23M20 4.5V8"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M20 14.5V21L24.5 23.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="21" r="1.6" fill="var(--chrono-cyan)" />
      </svg>
    </div>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const {
    statements,
    openRulesModal,
    triggerTimelineReset,
    theme,
    toggleTheme,
    hydrated,
  } = useAppStore();

  const activeCount = statements.filter((ps) => ps.status === "Active").length;
  const isAdminRoute = pathname?.startsWith("/admin");
  const effectiveTheme = hydrated ? theme : "dark";
  const isLight = effectiveTheme === "light";

  const handleScrollToSection = (sectionId: string, resetFilters = false) => {
    if (resetFilters) triggerTimelineReset();
    if (pathname !== "/") {
      router.push(`/#${sectionId}`);
      return;
    }
    const targetEl = document.getElementById(sectionId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--chrono-border)] bg-[var(--chrono-surface)] backdrop-blur-md transition-colors">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Left: Emblem + Brand */}
        <Link
          href="/"
          onClick={() => triggerTimelineReset()}
          className="group flex items-center gap-3"
        >
          <ChronometerEmblem className="h-10 w-10 transition-transform duration-300 group-hover:scale-105" />
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-serif text-lg font-bold tracking-wider text-[var(--chrono-brass)] sm:text-xl">
                PITCH CRAFT
              </span>
              <span className="rounded border border-[#EF4444]/40 bg-[#991B1B] px-1.5 py-0.5 font-mono text-[10px] font-bold tracking-wider text-[#FEE2E2] shadow-sm">
                1-HR SPRINT
              </span>
            </div>
            <span className="font-mono text-[10px] tracking-[0.14em] text-[var(--chrono-muted)] uppercase">
              TANTRA UTSAV • 1-HOUR IDEA PITCH
            </span>
          </div>
        </Link>

        {/* Center: Navigation Links */}
        <nav className="order-3 flex w-full flex-wrap items-center justify-center gap-4 border-t border-[var(--chrono-border-subtle)] pt-2.5 sm:gap-6 md:order-2 md:w-auto md:border-t-0 md:pt-0">
          <button
            type="button"
            onClick={() => handleScrollToSection("problem-timeline", true)}
            className={`inline-flex cursor-pointer items-center gap-1.5 border-b-2 pb-1 text-xs font-medium tracking-wide transition-colors sm:text-sm ${
              !isAdminRoute
                ? "border-[var(--chrono-brass)] text-[var(--chrono-brass)]"
                : "border-transparent text-[var(--chrono-text-soft)] hover:text-[var(--chrono-brass)]"
            }`}
          >
            <Compass className="h-3.5 w-3.5" />
            <span>Problem Timeline ({activeCount} PS)</span>
          </button>

          <button
            type="button"
            onClick={() => handleScrollToSection("ppt-structure", false)}
            className="inline-flex cursor-pointer items-center gap-1.5 border-b-2 border-transparent pb-1 text-xs font-medium tracking-wide text-[var(--chrono-text-soft)] transition-colors hover:border-[var(--chrono-cyan)] hover:text-[var(--chrono-cyan-text)] sm:text-sm"
          >
            <Layers className="h-3.5 w-3.5" />
            <span>PPT Structure</span>
          </button>

          <button
            type="button"
            onClick={() => openRulesModal("rules")}
            className="inline-flex cursor-pointer items-center gap-1.5 border-b-2 border-transparent pb-1 text-xs font-medium tracking-wide text-[var(--chrono-text-soft)] transition-colors hover:border-[var(--chrono-brass)] hover:text-[var(--chrono-brass)] sm:text-sm"
          >
            <ScrollText className="h-3.5 w-3.5" />
            <span>Sprint Rules</span>
          </button>
        </nav>

        {/* Right: Theme Toggle + Admin Button */}
        <div className="order-2 flex items-center gap-2 md:order-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isLight ? "Switch to Dark Theme" : "Switch to Light Theme"}
            title={isLight ? "Switch to Dark Theme" : "Switch to Light Theme"}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[var(--chrono-border)] bg-[var(--chrono-panel)] px-2.5 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-[var(--chrono-text-soft)] transition-colors hover:border-[var(--chrono-cyan)] hover:text-[var(--chrono-cyan-text)] sm:px-3 sm:py-2 sm:text-xs"
          >
            {isLight ? (
              <>
                <Moon className="h-3.5 w-3.5 text-[var(--chrono-cyan)]" />
                <span className="hidden sm:inline">DARK</span>
              </>
            ) : (
              <>
                <Sun className="h-3.5 w-3.5 text-[var(--chrono-brass)]" />
                <span className="hidden sm:inline">LIGHT</span>
              </>
            )}
          </button>

          <Link
            href="/admin"
            className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 font-mono text-[11px] font-semibold tracking-wider transition-all sm:px-3.5 sm:py-2 sm:text-xs ${
              isAdminRoute
                ? "border-[var(--chrono-cyan)] bg-[var(--chrono-cyan-soft)] text-[var(--chrono-cyan-text)] shadow-[0_0_18px_var(--chrono-cyan-soft)]"
                : "border-[var(--chrono-border-strong)] bg-[var(--chrono-surface-solid)] text-[var(--chrono-brass)] hover:border-[var(--chrono-brass)] hover:bg-[var(--chrono-brass-soft)]"
            }`}
          >
            <Shield className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">
              TIMEKEEPER&apos;S LOG (/ADMIN)
            </span>
            <span className="sm:hidden">ADMIN</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
