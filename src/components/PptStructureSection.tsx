"use client";

import React, { useState } from "react";
import {
  Award,
  Check,
  CheckCircle2,
  Copy,
  EyeOff,
  Layers,
  PlusCircle,
  ShieldAlert,
} from "lucide-react";
import {
  JUDGING_RUBRIC,
  PPT_CALLOUT_NOTES,
  PPT_SLIDE_STRUCTURE,
} from "@/data/problemStatements";

export function PptStructureSection() {
  const [copiedOutline, setCopiedOutline] = useState(false);
  const [selectedSlide, setSelectedSlide] = useState<number>(1);

  const handleCopyOutline = async () => {
    const lines = [
      "PITCH CRAFT (TANTRA UTSAV) — PARTICIPANT PPT STRUCTURE (8 + 1 SPARE SLIDE)",
      "8 core slides + 1 optional spare slide (max 9 slides total) • Blind judging (Team Name & PS ID only) • AI generation strictly prohibited",
      "",
      ...PPT_SLIDE_STRUCTURE.map(
        (slide) =>
          `SLIDE ${String(slide.slideNumber).padStart(2, "0")} (${slide.badge}) — ${slide.title}\n   ${slide.description}`
      ),
      "",
      `${PPT_CALLOUT_NOTES.spareSlideTitle}: ${PPT_CALLOUT_NOTES.spareSlideText}`,
      `${PPT_CALLOUT_NOTES.blindJudgingTitle}: ${PPT_CALLOUT_NOTES.blindJudgingText}`,
      "",
      "100-MARK JUDGING RUBRIC:",
      ...JUDGING_RUBRIC.map((r) => `- ${r.criterion}: ${r.marks} Marks`),
    ].join("\n");

    try {
      await navigator.clipboard.writeText(lines);
      setCopiedOutline(true);
      setTimeout(() => setCopiedOutline(false), 2400);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = lines;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopiedOutline(true);
      setTimeout(() => setCopiedOutline(false), 2400);
    }
  };

  return (
    <section
      id="ppt-structure"
      className="mx-auto mt-10 max-w-7xl scroll-mt-24 rounded-xl border border-[#D4A843]/30 bg-[#0F1420]/90 p-5 shadow-[0_24px_64px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(56,189,248,0.14)] backdrop-blur-md sm:p-8"
    >
      {/* Section Header & Quick Action */}
      <div className="flex flex-col gap-4 border-b border-[#D4A843]/25 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.18em] text-[#7DD3FC] uppercase">
            <Layers className="h-3 w-3" />
            <span>PARTICIPANT PPT STRUCTURE (8 + 1 SPARE SLIDE)</span>
          </div>
          <h2 className="mt-3 font-serif text-2xl font-extrabold tracking-wide text-[#D4A843] uppercase sm:text-3xl">
            PARTICIPANT PPT STRUCTURE (8 + 1 SPARE SLIDE)
          </h2>
          <p className="mt-1.5 text-xs italic text-[#CBD5E1] sm:text-sm">
            &ldquo;8 core slides + 1 optional spare slide (max 9 slides total) •
            Blind judging (Team Name &amp; PS ID only) • AI generation strictly
            prohibited&rdquo;
          </p>
        </div>

        <button
          type="button"
          onClick={handleCopyOutline}
          className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-md border px-4 py-2.5 font-mono text-xs font-bold tracking-wider uppercase transition-all ${
            copiedOutline
              ? "border-[#15803D] bg-[#15803D]/25 text-[#86EFAC]"
              : "border-[#D4A843]/60 bg-[#D4A843] text-[#07090E] shadow-[0_0_20px_rgba(212,168,67,0.25)] hover:bg-[#F59E0B]"
          }`}
        >
          {copiedOutline ? (
            <>
              <Check className="h-4 w-4" />
              <span>Copied 8-Slide Outline!</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" />
              <span>Copy 8-Slide Outline</span>
            </>
          )}
        </button>
      </div>

      {/* Interactive 8-Slide Visual Blueprint Grid */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PPT_SLIDE_STRUCTURE.map((slide) => {
          const isSelected = selectedSlide === slide.slideNumber;
          const isMandatory = slide.badge === "MANDATORY";

          const badgeClasses = isMandatory
            ? "border-[#EF4444]/45 bg-[#991B1B]/25 text-[#FCA5A5]"
            : "border-[#38BDF8]/35 bg-[#38BDF8]/10 text-[#7DD3FC]";

          return (
            <button
              key={slide.slideNumber}
              type="button"
              onClick={() => setSelectedSlide(slide.slideNumber)}
              className={`group relative flex h-full cursor-pointer flex-col justify-between rounded-lg border p-4 text-left transition-all duration-200 ${
                isSelected
                  ? "border-[#38BDF8]/70 bg-[#131C2E] shadow-[0_0_24px_rgba(56,189,248,0.16)]"
                  : "border-[#D4A843]/25 bg-[#090D16]/90 hover:-translate-y-0.5 hover:border-[#D4A843]/65 hover:bg-[#111827]"
              }`}
            >
              {/* Subtle corner ticks */}
              <span
                className="pointer-events-none absolute left-1.5 top-1.5 h-2 w-2 border-l border-t border-[#D4A843]/40"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute right-1.5 top-1.5 h-2 w-2 border-r border-t border-[#D4A843]/40"
                aria-hidden="true"
              />

              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[11px] font-bold tracking-wider ${
                      isSelected ? "text-[#38BDF8]" : "text-[#D4A843]"
                    }`}
                  >
                    SLIDE {String(slide.slideNumber).padStart(2, "0")}
                  </span>
                  <span
                    className={`rounded border px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-wider uppercase ${badgeClasses}`}
                  >
                    {slide.badge}
                  </span>
                </div>

                <h3 className="mt-2.5 font-serif text-sm leading-snug font-bold text-[#F8FAFC]">
                  {slide.title}
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">
                  {slide.description}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#D4A843]/15 pt-2.5 font-mono text-[10px]">
                <span className="text-[#94A3B8]">
                  {slide.slideNumber === 1
                    ? "Required Opener"
                    : slide.slideNumber === 8
                      ? "Required Closer"
                      : "Core Pitch Flow"}
                </span>
                <span
                  className={
                    isSelected
                      ? "font-bold text-[#38BDF8]"
                      : "text-[#D4A843]/70 group-hover:text-[#D4A843]"
                  }
                >
                  {isSelected ? "ACTIVE" : "INSPECT"}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Two Callout Notes: +1 Optional Spare Slide & Blind Judging Rule */}
      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="flex items-start gap-3 rounded-lg border border-[#38BDF8]/35 bg-[#0D1628]/90 p-4 shadow-[0_0_20px_rgba(56,189,248,0.08)]">
          <PlusCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#38BDF8]" />
          <div>
            <h3 className="font-mono text-xs font-bold tracking-wider text-[#7DD3FC] uppercase">
              {PPT_CALLOUT_NOTES.spareSlideTitle}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#CBD5E1] sm:text-sm">
              Need extra room for visuals, architecture, or wireframes? Teams
              may add{" "}
              <strong className="text-[#F8FAFC]">
                1 optional spare slide (maximum 9 slides total)
              </strong>{" "}
              before the final Thank You slide.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 rounded-lg border border-[#EF4444]/40 bg-[#1B0F14]/95 p-4">
          <EyeOff className="mt-0.5 h-5 w-5 shrink-0 text-[#EF4444]" />
          <div>
            <h3 className="font-mono text-xs font-bold tracking-wider text-[#FCA5A5] uppercase">
              {PPT_CALLOUT_NOTES.blindJudgingTitle}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#FECACA] sm:text-sm">
              Do{" "}
              <strong className="text-white">
                NOT mention participant names or college name
              </strong>{" "}
              anywhere in your presentation — use{" "}
              <strong className="text-[#FDE68A]">
                Team Name &amp; PS ID only
              </strong>
              .
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Strip: Event & Presentation Rules + 100-Mark Judging Rubric Visual Bars */}
      <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Left Card: Event & Presentation Rules Checklist */}
        <div className="rounded-lg border border-[#D4A843]/28 bg-[#090D16]/90 p-5">
          <h3 className="flex items-center gap-2 font-serif text-sm font-bold tracking-wider text-[#D4A843] uppercase">
            <ShieldAlert className="h-4 w-4 text-[#EF4444]" />
            <span>EVENT &amp; PRESENTATION RULES</span>
          </h3>
          <ul className="mt-3.5 space-y-2.5 text-xs leading-relaxed text-[#CBD5E1] sm:text-sm">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
              <span>
                <strong className="text-[#F8FAFC]">Team Size:</strong> Strictly
                teams of <strong className="text-[#F8FAFC]">2–3 members</strong>{" "}
                (solo participation is not allowed).
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
              <span>
                <strong className="text-[#F8FAFC]">Problem Statements:</strong>{" "}
                10 problem statements across 4 domains (3 AI/ML, 2 Data Science,
                2 Cybersecurity, 3 Web &amp; App Development).
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
              <span>
                <strong className="text-[#F8FAFC]">Slide Count:</strong> 8 core
                slides + 1 optional spare slide (
                <strong className="text-[#F8FAFC]">max 9 slides total</strong>);
                Slides 01 &amp; 08 mandatory; blind judging (Team Name &amp; PS
                ID only).
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#EF4444]" />
              <span className="text-[#FECACA]">
                <strong className="text-[#FCA5A5]">
                  AI tools strictly prohibited
                </strong>{" "}
                for generating ideas, content, designs, or slides (internet
                research via search engines &amp; documentation is permitted).
              </span>
            </li>
          </ul>
        </div>

        {/* Right Card: 100-Mark Judging Rubric Visual Bars */}
        <div className="rounded-lg border border-[#D4A843]/28 bg-[#090D16]/90 p-5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 font-serif text-sm font-bold tracking-wider text-[#D4A843] uppercase">
              <Award className="h-4 w-4 text-[#38BDF8]" />
              <span>100-MARK JUDGING RUBRIC</span>
            </h3>
            <span className="rounded border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-2 py-0.5 font-mono text-[10px] font-bold text-[#7DD3FC]">
              TOTAL: 100 MARKS
            </span>
          </div>

          <div className="mt-4 space-y-3">
            {JUDGING_RUBRIC.map((item, idx) => {
              const barColor =
                idx < 2
                  ? "from-[#D4A843] to-[#F59E0B]"
                  : idx < 4
                    ? "from-[#38BDF8] to-[#0284C7]"
                    : "from-[#94A3B8] to-[#D4A843]";
              return (
                <div key={item.criterion}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#E2E8F0]">
                      {item.criterion}
                    </span>
                    <span className="font-mono font-bold text-[#D4A843]">
                      {item.marks} Marks
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#161E31]">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${barColor}`}
                      style={{ width: `${item.marks}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
