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
      className="group relative flex h-full cursor-pointer flex-col justify-between overflow-hidden rounded-lg border border-[#D4A843]/28 bg-[#0F1420]/95 p-4 text-[#F8FAFC] shadow-[0_8px_24px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(56,189,248,0.12)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4A843]/80 hover:bg-[#131A29] hover:shadow-[0_12px_32px_rgba(212,168,67,0.14),0_0_22px_rgba(56,189,248,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
    >
      {/* Precision Chronometer Corner Ticks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1.5 top-1.5 h-2.5 w-2.5 border-l border-t border-[#D4A843]/45 transition-colors group-hover:border-[#38BDF8]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-1.5 top-1.5 h-2.5 w-2.5 border-r border-t border-[#D4A843]/45 transition-colors group-hover:border-[#38BDF8]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1.5 left-1.5 h-2.5 w-2.5 border-b border-l border-[#D4A843]/35 transition-colors group-hover:border-[#D4A843]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1.5 right-1.5 h-2.5 w-2.5 border-b border-r border-[#D4A843]/35 transition-colors group-hover:border-[#D4A843]"
      />

      <div>
        {/* Top Row: Pulsing gold/cyan time-dot + PS ID badge on left, Domain pill on right */}
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 rounded border border-[#D4A843]/30 bg-[#07090E]/90 px-2 py-1">
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#38BDF8] opacity-65" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#D4A843] group-hover:bg-[#38BDF8] transition-colors" />
            </span>
            <span className="font-mono text-[11px] font-bold tracking-wider text-[#FDE68A]">
              {statement.id}
            </span>
          </div>

          <span className="rounded border border-[#38BDF8]/25 bg-[#38BDF8]/10 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#7DD3FC] uppercase">
            {statement.domain}
          </span>
        </div>

        {/* Title */}
        <h3 className="mt-3.5 font-serif text-[15px] leading-snug font-bold tracking-tight text-[#F8FAFC] uppercase transition-colors group-hover:text-[#F59E0B]">
          {statement.title}
        </h3>

        {/* Summary: 3-line clamp */}
        <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#CBD5E1]">
          {statement.summary}
        </p>
      </div>

      {/* Footer separated by subtle brass hairline */}
      <div className="mt-4 flex items-center justify-between border-t border-[#D4A843]/20 pt-3">
        <div className="flex items-center gap-1.5 font-mono text-[11px] font-medium text-[#94A3B8]">
          <Clock className="h-3.5 w-3.5 text-[#38BDF8] transition-transform duration-500 group-hover:rotate-45" />
          <span>60 MIN WINDOW</span>
        </div>
        <span className="font-mono text-[11px] font-bold tracking-wider text-[#D4A843] transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-[#38BDF8]">
          UNLOCK BRIEF →
        </span>
      </div>
    </article>
  );
}
