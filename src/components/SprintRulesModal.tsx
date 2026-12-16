"use client";

import React, { useEffect } from "react";
import {
  Award,
  CheckCircle2,
  Clock,
  EyeOff,
  Layers,
  PlusCircle,
  ScrollText,
  ShieldAlert,
  X,
  Zap,
} from "lucide-react";
import { useAppStore } from "@/components/AppProviders";
import {
  JUDGING_RUBRIC,
  PPT_CALLOUT_NOTES,
  PPT_SLIDE_STRUCTURE,
} from "@/data/problemStatements";

export function SprintRulesModal() {
  const { rulesModalOpen, rulesModalTab, openRulesModal, closeRulesModal } =
    useAppStore();

  useEffect(() => {
    if (!rulesModalOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeRulesModal();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [rulesModalOpen, closeRulesModal]);

  if (!rulesModalOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#04060B]/85 p-3 backdrop-blur-md sm:p-6"
      onClick={closeRulesModal}
      role="dialog"
      aria-modal="true"
      aria-labelledby="sprint-rules-title"
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-[#D4A843]/55 bg-[#0F1420] shadow-[0_24px_70px_rgba(0,0,0,0.9),0_0_32px_rgba(56,189,248,0.08)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="flex items-center justify-between border-b border-[#D4A843]/30 bg-[#07090E] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ScrollText className="h-4 w-4 text-[#38BDF8]" />
            <h2
              id="sprint-rules-title"
              className="font-serif text-sm font-bold tracking-wider text-[#D4A843] uppercase sm:text-base"
            >
              {rulesModalTab === "rules"
                ? "THE TEMPORAL PROTOCOLS • 1-HOUR SPRINT RULES"
                : "PARTICIPANT PPT STRUCTURE (8 + 1 SPARE SLIDE)"}
            </h2>
          </div>
          <button
            type="button"
            onClick={closeRulesModal}
            className="cursor-pointer rounded-md p-1.5 text-[#94A3B8] transition-colors hover:bg-white/5 hover:text-[#F8FAFC]"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Switchable Tabs */}
        <div className="grid grid-cols-2 border-b border-[#D4A843]/25 bg-[#090D16] px-5 pt-3">
          <button
            type="button"
            onClick={() => openRulesModal("rules")}
            className={`flex cursor-pointer items-center justify-center gap-2 border-b-2 pb-3 font-mono text-xs font-semibold tracking-wider transition-colors ${
              rulesModalTab === "rules"
                ? "border-[#D4A843] text-[#D4A843]"
                : "border-transparent text-[#94A3B8] hover:text-[#F8FAFC]"
            }`}
          >
            <ScrollText className="h-3.5 w-3.5" />
            <span>Sprint Rules &amp; Rubric</span>
          </button>
          <button
            type="button"
            onClick={() => openRulesModal("slides")}
            className={`flex cursor-pointer items-center justify-center gap-2 border-b-2 pb-3 font-mono text-xs font-semibold tracking-wider transition-colors ${
              rulesModalTab === "slides"
                ? "border-[#38BDF8] text-[#7DD3FC]"
                : "border-transparent text-[#94A3B8] hover:text-[#F8FAFC]"
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            <span>PPT Structure (8 + 1)</span>
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 space-y-3 overflow-y-auto p-5">
          {rulesModalTab === "rules" ? (
            <>
              {/* Rule 1 */}
              <div className="rounded-lg border border-[#D4A843]/25 bg-[#07090E]/90 p-4">
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                  <div>
                    <h3 className="font-serif text-xs font-bold tracking-wider text-[#F8FAFC] uppercase sm:text-sm">
                      TEAM SIZE &amp; 1-HOUR RAPID IDEA-PITCHING SPRINT
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#CBD5E1] sm:text-sm">
                      Strictly teams of{" "}
                      <span className="font-semibold text-[#FDE68A]">
                        2–3 members
                      </span>{" "}
                      (solo participation is not allowed). Pick from{" "}
                      <span className="font-semibold text-[#FDE68A]">
                        10 problem statements across 4 domains
                      </span>{" "}
                      (3 AI/ML, 2 Data Science, 2 Cybersecurity, 3 Web &amp; App
                      Development). You have{" "}
                      <span className="font-semibold text-[#7DD3FC]">
                        1 hour
                      </span>{" "}
                      for research and slide creation,{" "}
                      <span className="font-semibold text-[#7DD3FC]">
                        15 minutes
                      </span>{" "}
                      for submission, a{" "}
                      <span className="font-semibold text-[#7DD3FC]">
                        5-minute
                      </span>{" "}
                      pitch, and{" "}
                      <span className="font-semibold text-[#7DD3FC]">
                        2 minutes
                      </span>{" "}
                      of Judges&apos; Q&amp;A.
                    </p>
                  </div>
                </div>
              </div>

              {/* Rule 2: Clause I */}
              <div className="rounded-lg border border-[#D4A843]/25 bg-[#07090E]/90 p-4">
                <div className="flex items-start gap-3">
                  <Zap className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A843]" />
                  <div>
                    <h3 className="font-serif text-xs font-bold tracking-wider text-[#F8FAFC] uppercase sm:text-sm">
                      CLAUSE I • 8 + 1 SLIDE DECK &amp; BLIND JUDGING
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#CBD5E1] sm:text-sm">
                      Build{" "}
                      <span className="font-semibold text-[#FDE68A]">
                        8 core slides + 1 optional spare slide (max 9 slides
                        total)
                      </span>{" "}
                      using PowerPoint, Canva, Google Slides, or any non-AI
                      design tool.{" "}
                      <span className="font-semibold text-[#FCA5A5]">
                        Blind Judging Rule:
                      </span>{" "}
                      Do NOT mention participant names or college name anywhere
                      in your deck — use Team Name &amp; PS ID only.
                    </p>
                  </div>
                </div>
              </div>

              {/* Rule 3: Clause II */}
              <div className="rounded-lg border border-[#EF4444]/40 bg-[#1B0F14] p-4">
                <div className="flex items-start gap-3">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#EF4444]" />
                  <div>
                    <h3 className="font-serif text-xs font-bold tracking-wider text-[#FCA5A5] uppercase sm:text-sm">
                      CLAUSE II • AI PROHIBITION &amp; RESEARCH POLICY
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#FECACA] sm:text-sm">
                      AI tools are{" "}
                      <span className="font-semibold text-white">
                        strictly prohibited
                      </span>{" "}
                      for generating ideas, text, designs, or slides. Standard
                      search engines, websites, articles, and documentation are
                      permitted.
                    </p>
                  </div>
                </div>
              </div>

              {/* Rule 4: Clause III */}
              <div className="rounded-lg border border-[#D4A843]/25 bg-[#07090E]/90 p-4">
                <div className="flex items-start gap-3">
                  <Award className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                  <div className="w-full">
                    <h3 className="font-serif text-xs font-bold tracking-wider text-[#F8FAFC] uppercase sm:text-sm">
                      CLAUSE III • 100-MARK JUDGING RUBRIC
                    </h3>
                    <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {JUDGING_RUBRIC.map((item) => (
                        <div
                          key={item.criterion}
                          className="flex items-center justify-between rounded border border-[#D4A843]/20 bg-[#0F1420] px-3 py-2 text-xs"
                        >
                          <span className="text-[#CBD5E1]">
                            {item.criterion}
                          </span>
                          <span className="ml-2 shrink-0 font-mono font-bold text-[#D4A843]">
                            {item.marks} Marks
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="space-y-2.5">
              <div className="rounded-lg border border-[#38BDF8]/30 bg-[#0D1628] px-3.5 py-2.5 text-xs text-[#7DD3FC]">
                8 core slides + 1 optional spare slide (max 9 slides total).{" "}
                <span className="font-semibold text-[#F8FAFC]">
                  Slides 01 &amp; 08 are strictly mandatory.
                </span>
              </div>
              {PPT_SLIDE_STRUCTURE.map((slide) => {
                const isMandatory = slide.badge === "MANDATORY";
                const badgeStyle = isMandatory
                  ? "bg-[#991B1B]/30 text-[#FCA5A5] border-[#EF4444]/45"
                  : "bg-[#38BDF8]/10 text-[#7DD3FC] border-[#38BDF8]/35";
                return (
                  <div
                    key={slide.slideNumber}
                    className="flex items-start gap-3 rounded-lg border border-[#D4A843]/22 bg-[#07090E]/90 p-3.5"
                  >
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#38BDF8]/45 bg-[#0D1322] font-mono text-xs font-bold text-[#38BDF8]">
                      {String(slide.slideNumber).padStart(2, "0")}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-serif text-xs font-bold tracking-wide text-[#F8FAFC] uppercase sm:text-sm">
                          Slide {String(slide.slideNumber).padStart(2, "0")} —{" "}
                          {slide.title}
                        </h4>
                        <span
                          className={`rounded border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase ${badgeStyle}`}
                        >
                          {slide.badge}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                        {slide.description}
                      </p>
                    </div>
                  </div>
                );
              })}

              <div className="rounded-lg border border-[#38BDF8]/35 bg-[#0D1628] p-3 text-xs text-[#CBD5E1]">
                <span className="inline-flex items-center gap-1.5 font-mono font-bold text-[#7DD3FC] uppercase">
                  <PlusCircle className="h-3.5 w-3.5" />
                  {PPT_CALLOUT_NOTES.spareSlideTitle}:
                </span>{" "}
                {PPT_CALLOUT_NOTES.spareSlideText}
              </div>

              <div className="rounded-lg border border-[#EF4444]/40 bg-[#1B0F14] p-3 text-xs text-[#FECACA]">
                <span className="inline-flex items-center gap-1.5 font-mono font-bold text-[#FCA5A5] uppercase">
                  <EyeOff className="h-3.5 w-3.5" />
                  {PPT_CALLOUT_NOTES.blindJudgingTitle}:
                </span>{" "}
                {PPT_CALLOUT_NOTES.blindJudgingText}
              </div>
            </div>
          )}
        </div>

        {/* Bottom CTA */}
        <div className="border-t border-[#D4A843]/25 bg-[#07090E] px-5 py-4">
          <button
            type="button"
            onClick={closeRulesModal}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#D4A843] px-4 py-3 font-mono text-xs font-bold tracking-wider text-[#07090E] uppercase shadow-[0_4px_20px_rgba(212,168,67,0.3)] transition-colors hover:bg-[#F59E0B] sm:text-sm"
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>I ACCEPT THE 1-HOUR CHALLENGE</span>
          </button>
        </div>
      </div>
    </div>
  );
}
