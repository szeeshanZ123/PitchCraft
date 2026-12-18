"use client";

import React, { useMemo, useState } from "react";
import { RotateCcw, Search, X } from "lucide-react";
import { useAppStore } from "@/components/AppProviders";
import { ChronosBackdrop } from "@/components/ChronosBackdrop";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PptStructureSection } from "@/components/PptStructureSection";
import { ProblemCard } from "@/components/ProblemCard";
import { ProblemDetailModal } from "@/components/ProblemDetailModal";
import { SprintRulesModal } from "@/components/SprintRulesModal";
import { TemporalHud } from "@/components/TemporalHud";
import { DOMAIN_CATEGORIES } from "@/data/problemStatements";
import { DomainCategory, ProblemStatement } from "@/types/problem";

type DomainFilter = "ALL" | DomainCategory;

function ProblemTimelineContent() {
  const { statements } = useAppStore();
  const [selectedDomain, setSelectedDomain] = useState<DomainFilter>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeStatement, setActiveStatement] =
    useState<ProblemStatement | null>(null);

  const activeStatements = useMemo(
    () => statements.filter((ps) => ps.status === "Active"),
    [statements]
  );

  const domainCounts = useMemo(() => {
    const counts: Record<DomainCategory, number> = {
      "AI / ML": 0,
      "DATA SCIENCE": 0,
      CYBERSECURITY: 0,
      "WEB & APP DEV": 0,
    };
    for (const ps of activeStatements) {
      if (ps.domain in counts) {
        counts[ps.domain] = (counts[ps.domain] ?? 0) + 1;
      }
    }
    return counts;
  }, [activeStatements]);

  const filteredStatements = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return activeStatements.filter((ps) => {
      const matchesDomain =
        selectedDomain === "ALL" || ps.domain === selectedDomain;
      if (!matchesDomain) return false;
      if (!query) return true;
      return (
        ps.id.toLowerCase().includes(query) ||
        ps.title.toLowerCase().includes(query) ||
        ps.summary.toLowerCase().includes(query) ||
        ps.domain.toLowerCase().includes(query) ||
        ps.beneficiaries.toLowerCase().includes(query) ||
        ps.focusAreas.some((area) => area.toLowerCase().includes(query))
      );
    });
  }, [activeStatements, selectedDomain, searchQuery]);

  return (
    <>
      <main className="relative z-10 flex-1 px-4 pb-16 pt-10 sm:px-6 sm:pt-12">
        {/* Hero Header */}
        <section className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--chrono-cyan-border)] bg-[var(--chrono-panel-alt)] px-3.5 py-1 font-mono text-[10px] font-semibold tracking-[0.2em] text-[var(--chrono-cyan-text)] uppercase shadow-[0_0_20px_var(--chrono-cyan-soft)]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--chrono-cyan)]" />
            <span>CHRONO ARCHIVE • TANTRA UTSAV</span>
          </div>

          <h1 className="mt-4 font-serif text-3xl font-extrabold tracking-wide text-[var(--chrono-brass)] uppercase sm:text-5xl md:text-[54px]">
            THE PROBLEM TIMELINE
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm italic text-[var(--chrono-text-soft)] sm:text-base">
            &ldquo;10 challenges across 4 domains. 60 minutes on the clock. Lock
            your era, craft your deck, and pitch.&rdquo;
          </p>
        </section>

        {/* Interactive 1-Hour Chronometer & 4-Stage Sprint Track HUD */}
        <TemporalHud />

        {/* Main Problem Grid Container */}
        <section
          id="problem-timeline"
          className="mx-auto mt-8 max-w-7xl scroll-mt-24 rounded-xl border border-[var(--chrono-border)] bg-[var(--chrono-surface)] p-4 backdrop-blur-md transition-colors sm:p-6"
          style={{ boxShadow: "var(--chrono-shadow)" }}
        >
          {/* Filter & Search Bar */}
          <div className="flex flex-col gap-3 border-b border-[var(--chrono-border-subtle)] pb-5 lg:flex-row lg:items-center lg:justify-between">
            {/* Domain Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedDomain("ALL")}
                className={`cursor-pointer rounded-md border px-3 py-1.5 font-mono text-xs font-bold tracking-wider transition-all ${
                  selectedDomain === "ALL"
                    ? "border-[var(--chrono-brass)] bg-[var(--chrono-brass-btn-bg)] text-[var(--chrono-brass-btn-text)] shadow-sm"
                    : "border-[var(--chrono-border)] bg-[var(--chrono-panel)] text-[var(--chrono-muted)] hover:border-[var(--chrono-border-strong)] hover:text-[var(--chrono-text)]"
                }`}
              >
                ALL ({activeStatements.length})
              </button>

              {DOMAIN_CATEGORIES.map((domain) => {
                const isSelected = selectedDomain === domain;
                return (
                  <button
                    key={domain}
                    type="button"
                    onClick={() => setSelectedDomain(domain)}
                    className={`cursor-pointer rounded-md border px-3 py-1.5 font-mono text-xs font-semibold tracking-wider transition-all ${
                      isSelected
                        ? "border-[var(--chrono-brass)] bg-[var(--chrono-brass-btn-bg)] text-[var(--chrono-brass-btn-text)] shadow-sm"
                        : "border-[var(--chrono-border)] bg-[var(--chrono-panel)] text-[var(--chrono-muted)] hover:border-[var(--chrono-cyan)] hover:text-[var(--chrono-cyan-text)]"
                    }`}
                  >
                    {domain} ({domainCounts[domain]})
                  </button>
                );
              })}
            </div>

            {/* Right-Aligned Live Search Input */}
            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--chrono-brass)]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search the timeline..."
                aria-label="Search the timeline"
                className="w-full rounded-full border border-[var(--chrono-border)] bg-[var(--chrono-panel)] py-2 pl-9 pr-8 text-xs text-[var(--chrono-text)] placeholder-[var(--chrono-dim)] transition-colors focus:border-[var(--chrono-cyan)] focus:outline-none sm:text-sm"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer rounded-full p-0.5 text-[var(--chrono-muted)] hover:text-[var(--chrono-text)]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* 4-Column Responsive Grid */}
          {filteredStatements.length > 0 ? (
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {filteredStatements.map((ps) => (
                <ProblemCard
                  key={ps.id}
                  statement={ps}
                  onSelect={(item) => setActiveStatement(item)}
                />
              ))}
            </div>
          ) : (
            <div className="mt-6 flex flex-col items-center justify-center rounded-lg border border-dashed border-[var(--chrono-border)] bg-[var(--chrono-panel)] px-6 py-14 text-center">
              <p className="font-serif text-lg font-bold text-[var(--chrono-brass)]">
                NO TIMELINE CHALLENGES MATCHED
              </p>
              <p className="mt-1.5 max-w-md text-xs text-[var(--chrono-muted)] sm:text-sm">
                {activeStatements.length === 0
                  ? "All problem statements are currently hidden in the Timekeeper's Log."
                  : "Try adjusting your domain filter or clearing the search keywords."}
              </p>
              {(selectedDomain !== "ALL" || searchQuery) && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedDomain("ALL");
                    setSearchQuery("");
                  }}
                  className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-md border border-[var(--chrono-cyan-border)] bg-[var(--chrono-cyan-soft)] px-4 py-2 font-mono text-xs font-semibold text-[var(--chrono-cyan-text)] transition-colors hover:border-[var(--chrono-cyan)]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>RESET TIMELINE FILTERS</span>
                </button>
              )}
            </div>
          )}
        </section>

        {/* Dedicated Participant PPT Structure (8 + 1 Spare Slide) Section */}
        <PptStructureSection />
      </main>

      <ProblemDetailModal
        statement={activeStatement}
        onClose={() => setActiveStatement(null)}
      />
    </>
  );
}

export default function HomePage() {
  const { resetSignal } = useAppStore();

  return (
    <div className="relative flex min-h-screen flex-col">
      <ChronosBackdrop />
      <Navbar />
      <ProblemTimelineContent key={resetSignal} />
      <Footer />
      <SprintRulesModal />
    </div>
  );
}
