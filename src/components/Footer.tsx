"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Clock, Compass, FileText, Lock, ScrollText } from "lucide-react";
import { useAppStore } from "@/components/AppProviders";
import { ChronometerEmblem } from "@/components/Navbar";

export function Footer() {
  const pathname = usePathname();
  const router = useRouter();
  const { openRulesModal, triggerTimelineReset } = useAppStore();

  const handleGoSection = (sectionId: string, reset = false) => {
    if (reset) triggerTimelineReset();
    if (pathname !== "/") {
      router.push(`/#${sectionId}`);
      return;
    }
    const targetEl = document.getElementById(sectionId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <footer className="relative z-10 mt-auto border-t border-[#D4A843]/28 bg-[#07090E]/95">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Col 1: Brand & Credits */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <ChronometerEmblem className="h-9 w-9" />
              <div>
                <h3 className="font-serif text-base font-bold tracking-wider text-[#D4A843]">
                  PITCH CRAFT
                </h3>
                <p className="font-mono text-[10px] tracking-[0.14em] text-[#94A3B8] uppercase">
                  TANTRA UTSAV • 1-HOUR TECHNICAL IDEA-PITCHING COMPETITION
                </p>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-[#94A3B8]">
              10 rapid-fire technical problem statements across 4 domains: AI /
              ML, Data Science, Cybersecurity, and Web &amp; App Dev. Research
              fast, architect boldly, and pitch in 5 minutes.
            </p>
            <div className="rounded-lg border border-[#D4A843]/25 bg-[#0F1420]/90 px-3.5 py-2.5 text-xs text-[#CBD5E1]">
              <p className="font-medium text-[#D4A843]">
                Event Head: <span className="text-[#F8FAFC]">Zeeshan Shaikh</span>{" "}
                <span className="text-[#38BDF8]">|</span> Sub-Head:{" "}
                <span className="text-[#F8FAFC]">Sifat Shaikh</span>
              </p>
              <p className="mt-1 text-[#94A3B8]">
                Coordinators:{" "}
                <span className="text-[#E2E8F0]">Shifa, Ayan, Faiz, Sahil</span>
              </p>
            </div>
          </div>

          {/* Col 2: The Challenges */}
          <div className="space-y-3">
            <h4 className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.16em] text-[#D4A843] uppercase">
              <Compass className="h-3.5 w-3.5 text-[#38BDF8]" />
              THE CHALLENGES
            </h4>
            <ul className="space-y-2.5 text-sm text-[#CBD5E1]">
              <li>
                <button
                  type="button"
                  onClick={() => handleGoSection("problem-timeline", true)}
                  className="inline-flex cursor-pointer items-center gap-2 text-left transition-colors hover:text-[#D4A843]"
                >
                  <Clock className="h-3.5 w-3.5 text-[#38BDF8]" />
                  <span>The Problem Timeline (All 10 PS)</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openRulesModal("rules")}
                  className="inline-flex cursor-pointer items-center gap-2 text-left transition-colors hover:text-[#D4A843]"
                >
                  <ScrollText className="h-3.5 w-3.5 text-[#D4A843]" />
                  <span>1-Hour Sprint Rules</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleGoSection("ppt-structure", false)}
                  className="inline-flex cursor-pointer items-center gap-2 text-left transition-colors hover:text-[#7DD3FC]"
                >
                  <FileText className="h-3.5 w-3.5 text-[#38BDF8]" />
                  <span>PPT Structure (8 + 1 Spare Slide)</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Timekeeper's Quarters */}
          <div className="space-y-3">
            <h4 className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.16em] text-[#D4A843] uppercase">
              <Lock className="h-3.5 w-3.5 text-[#38BDF8]" />
              TIMEKEEPER&apos;S QUARTERS
            </h4>
            <ul className="space-y-2.5 text-sm text-[#CBD5E1]">
              <li>
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-2 font-medium text-[#F8FAFC] transition-colors hover:text-[#D4A843]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
                  <span>Timekeeper&apos;s Log Login (/admin)</span>
                </Link>
              </li>
            </ul>
            <p className="text-xs leading-relaxed text-[#64748B]">
              Restricted organizer console for managing live visibility,
              editing briefs, and releasing challenge tracks during Tantra Utsav.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-[#D4A843]/20 pt-5 text-center font-mono text-[11px] text-[#64748B] sm:flex-row sm:text-left">
          <span>CHRONOS PROTOCOL • PITCH CRAFT • TANTRA UTSAV</span>
          <span>60-MIN PREP • 15-MIN SUBMIT • 5-MIN PITCH + 2-MIN Q&amp;A</span>
        </div>
      </div>
    </footer>
  );
}
