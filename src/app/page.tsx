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
          <div className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/30 bg-[#0D1322]/90 px-3.5 py-1 font-mono text-[10px] font-semibold tracking-[0.2em] text-[#7DD3FC] uppercase shadow-[0_0_20px_rgba(56,189,248,0.12)]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#38BDF8]" />
            <span>CHRONO ARCHIVE • TANTRA UTSAV</span>
          </div>

          <h1 className="mt-4 font-serif text-3xl font-extrabold tracking-wide text-[#D4A843] uppercase drop-shadow-[0_2px_20px_rgba(212,168,67,0.28)] sm:text-5xl md:text-[54px]">
            THE PROBLEM TIMELINE
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm italic text-[#CBD5E1] sm:text-base">
            &ldquo;10 challenges across 4 domains. 60 minutes on the clock. Lock
            your era, craft your deck, and pitch.&rdquo;
          </p>
        </section>

        {/* Interactive 1-Hour Chronometer & 4-Stage Sprint Track HUD */}
        <TemporalHud />

        {/* Main Problem Grid Container */}
        <section
          id="problem-timeline"
          className="mx-auto mt-8 max-w-7xl scroll-mt-24 rounded-xl border border-[#D4A843]/30 bg-[#0F1420]/88 p-4 shadow-[0_24px_64px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(56,189,248,0.12)] backdrop-blur-md sm:p-6"
        >
          {/* Filter & Search Bar */}
          <div className="flex flex-col gap-3 border-b border-[#D4A843]/20 pb-5 lg:flex-row lg:items-center lg:justify-between">
            {/* Domain Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedDomain("ALL")}
                className={`cursor-pointer rounded-md border px-3 py-1.5 font-mono text-xs font-bold tracking-wider transition-all ${
                  selectedDomain === "ALL"
                    ? "border-[#D4A843] bg-[#D4A843] text-[#07090E] shadow-[0_0_16px_rgba(212,168,67,0.3)]"
                    : "border-[#D4A843]/28 bg-[#07090E]/85 text-[#94A3B8] hover:border-[#D4A843]/65 hover:text-[#F8FAFC]"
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
                        ? "border-[#D4A843] bg-[#D4A843] text-[#07090E] shadow-[0_0_16px_rgba(212,168,67,0.3)]"
                        : "border-[#D4A843]/28 bg-[#07090E]/85 text-[#94A3B8] hover:border-[#38BDF8]/60 hover:text-[#7DD3FC]"
                    }`}
                  >
                    {domain} ({domainCounts[domain]})
                  </button>
                );
              })}
            </div>

            {/* Right-Aligned Live Search Input */}
            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#D4A843]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search the timeline..."
                aria-label="Search the timeline"
                className="w-full rounded-full border border-[#D4A843]/35 bg-[#07090E] py-2 pl-9 pr-8 text-xs text-[#F8FAFC] placeholder-[#64748B] transition-colors focus:border-[#38BDF8] focus:outline-none sm:text-sm"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer rounded-full p-0.5 text-[#94A3B8] hover:text-[#F8FAFC]"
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
            <div className="mt-6 flex flex-col items-center justify-center rounded-lg border border-dashed border-[#D4A843]/35 bg-[#07090E]/80 px-6 py-14 text-center">
              <p className="font-serif text-lg font-bold text-[#D4A843]">
                NO TIMELINE CHALLENGES MATCHED
              </p>
              <p className="mt-1.5 max-w-md text-xs text-[#94A3B8] sm:text-sm">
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
                  className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-md border border-[#38BDF8]/50 bg-[#38BDF8]/10 px-4 py-2 font-mono text-xs font-semibold text-[#7DD3FC] transition-colors hover:bg-[#38BDF8]/20"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>RESET TIMELINE FILTERS</span>
                </button>
              )}
            </div>
          )}
        </section>

        {/* Dedicated Mandatory 10-Slide PPT Architecture Section */}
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
