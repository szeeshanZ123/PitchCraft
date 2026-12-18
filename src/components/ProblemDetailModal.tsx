"use client";

import React, { useEffect, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Flag,
  Sparkles,
  X,
} from "lucide-react";
import { ProblemStatement } from "@/types/problem";

interface ProblemDetailModalProps {
  statement: ProblemStatement | null;
  onClose: () => void;
}

export function ProblemDetailModal({
  statement,
  onClose,
}: ProblemDetailModalProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const copied = Boolean(statement && copiedId === statement.id);

  useEffect(() => {
    if (!statement) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [statement, onClose]);

  if (!statement) return null;

  const handleCopyBrief = async () => {
    const targetId = statement.id;
    const formatted = [
      `PITCH CRAFT • ${statement.id} (${statement.domain})`,
      `${statement.title.toUpperCase()}`,
      "",
      "THE CHALLENGE BRIEF:",
      statement.challengeBrief,
      "",
      `AFFECTED USERS: ${statement.beneficiaries}`,
      "",
      "KEY PITCH FOCUS AREAS:",
      ...statement.focusAreas.map((area, idx) => `${idx + 1}. ${area}`),
    ].join("\n");

    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedId(targetId);
      setTimeout(() => {
        setCopiedId((curr) => (curr === targetId ? null : curr));
      }, 2200);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = formatted;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopiedId(targetId);
      setTimeout(() => {
        setCopiedId((curr) => (curr === targetId ? null : curr));
      }, 2200);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 backdrop-blur-md sm:p-6"
      style={{ backgroundColor: "var(--chrono-modal-backdrop)" }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="ps-modal-title"
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-[var(--chrono-border-strong)] bg-[var(--chrono-surface-solid)] text-[var(--chrono-text)]"
        style={{ boxShadow: "var(--chrono-shadow)" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--chrono-border)] bg-[var(--chrono-panel)] px-4 py-3 sm:px-6">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-[var(--chrono-border-strong)] bg-[var(--chrono-surface-solid)] px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-[var(--chrono-brass)] transition-colors hover:border-[var(--chrono-brass)] hover:bg-[var(--chrono-brass-soft)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>BACK TO TIMELINE</span>
            </button>

            <span className="hidden font-mono text-[11px] tracking-[0.14em] text-[var(--chrono-muted)] uppercase sm:inline">
              PITCH CRAFT • {statement.id} • 1-HOUR PITCH
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyBrief}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded border px-3 py-1 font-mono text-xs font-semibold transition-colors ${
                copied
                  ? "border-[#15803D] bg-[#15803D] text-white"
                  : "border-[var(--chrono-cyan-border)] bg-[var(--chrono-cyan-soft)] text-[var(--chrono-cyan-text)] hover:border-[var(--chrono-cyan)]"
              }`}
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Brief</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded p-1 text-[var(--chrono-muted)] transition-colors hover:bg-[var(--chrono-brass-soft)] hover:text-[var(--chrono-text)]"
              aria-label="Close problem brief"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Chronometer Body */}
        <div className="flex-1 space-y-6 overflow-y-auto px-5 py-6 sm:px-8 sm:py-7">
          {/* Metadata Row */}
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded border border-[var(--chrono-border-strong)] bg-[var(--chrono-panel)] px-2.5 py-1 font-mono text-xs font-bold tracking-wider text-[var(--chrono-brass-text)]">
              {statement.id}
            </span>
            <span className="rounded border border-[var(--chrono-cyan-border)] bg-[var(--chrono-cyan-soft)] px-2.5 py-0.5 font-mono text-xs font-semibold tracking-wider text-[var(--chrono-cyan-text)] uppercase">
              {statement.domain}
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold text-white ${
                statement.status === "Active" ? "bg-[#15803D]" : "bg-[#52525B]"
              }`}
            >
              {statement.status}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--chrono-border)] bg-[var(--chrono-panel)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--chrono-brass)]">
              <Clock className="h-3 w-3 text-[var(--chrono-cyan)]" />
              <span>60 MIN WINDOW</span>
            </span>
          </div>

          {/* Title & Lead Quote */}
          <div>
            <h2
              id="ps-modal-title"
              className="font-serif text-2xl leading-tight font-bold tracking-tight text-[var(--chrono-text)] uppercase sm:text-3xl"
            >
              {statement.title}
            </h2>
            <blockquote className="mt-4 border-l-2 border-[var(--chrono-cyan)] pl-4 text-sm leading-relaxed italic text-[var(--chrono-text-soft)] sm:text-[15px]">
              {statement.leadQuote}
            </blockquote>
          </div>

          <hr className="border-[var(--chrono-border-subtle)]" />

          {/* Section 1: THE CHALLENGE BRIEF */}
          <section className="space-y-2">
            <h3 className="flex items-center gap-2 font-serif text-xs font-bold tracking-[0.12em] text-[var(--chrono-brass)] uppercase sm:text-sm">
              <Flag className="h-4 w-4 text-[var(--chrono-cyan)]" />
              <span>THE CHALLENGE BRIEF</span>
            </h3>
            <p className="text-sm leading-relaxed text-[var(--chrono-text-soft)]">
              {statement.challengeBrief}
            </p>
          </section>

          {/* Section 2: REAL-WORLD CONTEXT & AFFECTED USERS */}
          <section className="rounded-lg border border-[var(--chrono-border)] bg-[var(--chrono-panel)] p-4 sm:p-5">
            <h3 className="flex items-center gap-2 font-serif text-xs font-bold tracking-[0.12em] text-[var(--chrono-brass)] uppercase sm:text-sm">
              <BookOpen className="h-4 w-4 text-[var(--chrono-cyan)]" />
              <span>REAL-WORLD CONTEXT &amp; AFFECTED USERS</span>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--chrono-text-soft)]">
              {statement.realWorldContext}
            </p>
            <div className="mt-3 border-t border-[var(--chrono-border-subtle)] pt-2.5 text-xs text-[var(--chrono-muted)]">
              <span className="font-mono font-bold tracking-wider text-[var(--chrono-cyan-text)] uppercase">
                Target Beneficiaries:{" "}
              </span>
              <span className="text-[var(--chrono-text)]">
                {statement.beneficiaries}
              </span>
            </div>
          </section>

          {/* Section 3: EXPECTED SOLUTION DIRECTION (1-HOUR PITCH SCOPE) */}
          <section className="overflow-hidden rounded-lg border border-[var(--chrono-cyan-border)] bg-[var(--chrono-panel-alt)]">
            <div className="flex items-center gap-2 border-b border-[var(--chrono-cyan-border)] bg-[var(--chrono-panel)] px-4 py-3 sm:px-5">
              <Sparkles className="h-4 w-4 text-[var(--chrono-cyan)]" />
              <h3 className="font-serif text-xs font-bold tracking-[0.12em] text-[var(--chrono-brass)] uppercase sm:text-sm">
                EXPECTED SOLUTION DIRECTION (1-HOUR PITCH SCOPE)
              </h3>
            </div>
            <div className="px-4 py-4 sm:px-5">
              <p className="text-sm leading-relaxed text-[var(--chrono-text-soft)]">
                {statement.expectedSolution}
              </p>
            </div>
          </section>

          {/* Section 4: KEY PITCH FOCUS AREAS */}
          <section className="space-y-3">
            <h3 className="flex items-center gap-2 font-serif text-xs font-bold tracking-[0.12em] text-[var(--chrono-brass)] uppercase sm:text-sm">
              <CheckCircle2 className="h-4 w-4 text-[var(--chrono-cyan)]" />
              <span>KEY PITCH FOCUS AREAS</span>
            </h3>
            <div className="space-y-2.5">
              {statement.focusAreas.map((focus, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 rounded-lg border border-[var(--chrono-border-subtle)] bg-[var(--chrono-panel)] px-3.5 py-3"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--chrono-cyan-border)] bg-[var(--chrono-surface-solid)] font-mono text-xs font-bold text-[var(--chrono-cyan)]">
                    {idx + 1}
                  </span>
                  <p className="text-sm leading-snug text-[var(--chrono-text)]">
                    {focus}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 5: SPRINT CONSTRAINTS */}
          <section className="rounded-lg border border-[var(--chrono-danger-border)] bg-[var(--chrono-danger-bg)] p-4 sm:p-5">
            <h3 className="flex items-center gap-2 font-serif text-xs font-bold tracking-[0.12em] text-[var(--chrono-danger-title)] uppercase sm:text-sm">
              <AlertTriangle className="h-4 w-4 text-[#EF4444]" />
              <span>SPRINT CONSTRAINTS</span>
            </h3>
            <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-[var(--chrono-danger-text)] sm:text-sm">
              <li>
                1-hour preparation window + 15-minute submission deadline
                (followed by 5-min pitch + 2-min Q&amp;A).
              </li>
              <li>
                AI tools are strictly prohibited for generating ideas, content,
                designs, or slides (internet research is allowed).
              </li>
              <li>
                Presentation must follow the 8-slide (+1 optional spare slide,
                max 9 slides total) blind-judging format (Slides 01 &amp; 08 are
                mandatory; use Team Name &amp; PS ID only—no participant or
                college names).
              </li>
            </ul>
          </section>

          {/* Bottom Footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--chrono-border-subtle)] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-[var(--chrono-border-strong)] bg-[var(--chrono-panel)] px-4 py-2.5 font-mono text-xs font-bold tracking-wider text-[var(--chrono-text)] transition-colors hover:border-[var(--chrono-brass)] hover:bg-[var(--chrono-brass-soft)]"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[var(--chrono-brass)]" />
              <span>BACK TO PROBLEM TIMELINE</span>
            </button>

            <div className="flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-[var(--chrono-cyan-text)]">
              <Clock className="h-3.5 w-3.5 text-[var(--chrono-cyan)]" />
              <span>1-HOUR TIMEBOX ACTIVE</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
