"use client";

import React from "react";
import { Clock } from "lucide-react";
import { ProblemStatement } from "@/types/problem";

interface ProblemCardProps {
  statement: ProblemStatement;
  onSelect: (statement: ProblemStatement) => void;
}

export function ProblemCard({ statement, onSelect }: ProblemCardProps) {
  return (
    <article
      role="button"
      tabIndex={0}
      onClick={() => onSelect(statement)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(statement);
        }
      }}
      style={{ boxShadow: "var(--chrono-card-shadow)" }}
      className="group relative flex h-full cursor-pointer flex-col justify-between overflow-hidden rounded-lg border border-[var(--chrono-border)] bg-[var(--chrono-card)] p-4 text-[var(--chrono-text)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--chrono-border-strong)] hover:bg-[var(--chrono-card-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--chrono-cyan)]"
    >
      {/* Precision Chronometer Corner Ticks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1.5 top-1.5 h-2.5 w-2.5 border-l border-t border-[var(--chrono-border-strong)] transition-colors group-hover:border-[var(--chrono-cyan)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-1.5 top-1.5 h-2.5 w-2.5 border-r border-t border-[var(--chrono-border-strong)] transition-colors group-hover:border-[var(--chrono-cyan)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1.5 left-1.5 h-2.5 w-2.5 border-b border-l border-[var(--chrono-border)] transition-colors group-hover:border-[var(--chrono-brass)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1.5 right-1.5 h-2.5 w-2.5 border-b border-r border-[var(--chrono-border)] transition-colors group-hover:border-[var(--chrono-brass)]"
      />

      <div>
        {/* Top Row: Pulsing gold/cyan time-dot + PS ID badge on left, Domain pill on right */}
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 rounded border border-[var(--chrono-border)] bg-[var(--chrono-panel)] px-2 py-1">
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--chrono-cyan)] opacity-65" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--chrono-brass)] transition-colors group-hover:bg-[var(--chrono-cyan)]" />
            </span>
            <span className="font-mono text-[11px] font-bold tracking-wider text-[var(--chrono-brass-text)]">
              {statement.id}
            </span>
          </div>

          <span className="rounded border border-[var(--chrono-cyan-border)] bg-[var(--chrono-cyan-soft)] px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[var(--chrono-cyan-text)] uppercase">
            {statement.domain}
          </span>
        </div>

        {/* Title */}
        <h3 className="mt-3.5 font-serif text-[15px] leading-snug font-bold tracking-tight text-[var(--chrono-text)] uppercase transition-colors group-hover:text-[var(--chrono-brass-bright)]">
          {statement.title}
        </h3>

        {/* Summary: 3-line clamp */}
        <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[var(--chrono-text-soft)]">
          {statement.summary}
        </p>
      </div>

      {/* Footer separated by subtle brass hairline */}
      <div className="mt-4 flex items-center justify-between border-t border-[var(--chrono-border-subtle)] pt-3">
        <div className="flex items-center gap-1.5 font-mono text-[11px] font-medium text-[var(--chrono-muted)]">
          <Clock className="h-3.5 w-3.5 text-[var(--chrono-cyan)] transition-transform duration-500 group-hover:rotate-45" />
          <span>60 MIN WINDOW</span>
        </div>
        <span className="font-mono text-[11px] font-bold tracking-wider text-[var(--chrono-brass)] transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-[var(--chrono-cyan-text)]">
          UNLOCK BRIEF →
        </span>
      </div>
    </article>
  );
}
