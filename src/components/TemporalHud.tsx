"use client";

import React from "react";
import { Lock } from "lucide-react";
import { useAppStore } from "@/components/AppProviders";
import { SPRINT_TIMELINE_STAGES } from "@/data/problemStatements";

export function formatChronoTime(totalSeconds: number) {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(clamped / 3600);
  const mins = Math.floor((clamped % 3600) / 60);
  const secs = clamped % 60;
  return `${String(hrs).padStart(2, "0")} : ${String(mins).padStart(
    2,
    "0"
  )} : ${String(secs).padStart(2, "0")}`;
}

export function TemporalHud() {
  const { timerSnapshot, secondsLeft, timerLoading } = useAppStore();

  const totalDuration = timerSnapshot.durationSeconds || 3600;
  const elapsed = Math.max(0, totalDuration - secondsLeft);
  const secondHandDeg = (elapsed % 60) * 6;
  const minuteHandDeg = ((elapsed / 60) % 60) * 6;

  const isRunning = timerSnapshot.status === "running" && secondsLeft > 0;
  const isPaused = timerSnapshot.status === "paused" && secondsLeft > 0;
  const isComplete = secondsLeft === 0 && timerSnapshot.status !== "idle";

  const statusLabel = timerLoading
    ? "SYNCHRONIZING CLOCK..."
    : isRunning
      ? "LIVE GLOBAL SPRINT • SYNCED"
      : isPaused
        ? "SPRINT PAUSED BY TIMEKEEPER"
        : isComplete
          ? "TIMEBOX COMPLETE • SUBMIT DECK"
          : "AWAITING TIMEKEEPER START";

  return (
    <div className="mx-auto mt-7 max-w-7xl rounded-xl border border-[#D4A843]/30 bg-[#0F1420]/90 p-4 shadow-[0_16px_48px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(56,189,248,0.12)] backdrop-blur-md sm:px-6 sm:py-4">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        {/* Left: Read-Only Synced Digital + Analog Sprint Clock Widget */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-[#D4A843]/25 bg-[#07090E]/85 px-4 py-3 sm:justify-start">
          <div className="flex items-center gap-3.5">
            {/* Analog Chronometer Mini Dial */}
            <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#D4A843]/50 bg-[#0D1322] shadow-[0_0_18px_rgba(56,189,248,0.15)]">
              <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none">
                <circle
                  cx="24"
                  cy="24"
                  r="20"
                  stroke="#D4A843"
                  strokeOpacity="0.45"
                  strokeWidth="1"
                  strokeDasharray="2 3"
                />
                {/* Minute hand */}
                <line
                  x1="24"
                  y1="24"
                  x2="24"
                  y2="11"
                  stroke="#D4A843"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  transform={`rotate(${minuteHandDeg} 24 24)`}
                />
                {/* Second hand */}
                <line
                  x1="24"
                  y1="27"
                  x2="24"
                  y2="7"
                  stroke="#38BDF8"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  transform={`rotate(${secondHandDeg} 24 24)`}
                />
                <circle cx="24" cy="24" r="2.2" fill="#38BDF8" />
              </svg>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span
                  className={`h-2 w-2 rounded-full ${
                    isRunning
                      ? "animate-pulse bg-[#38BDF8] shadow-[0_0_8px_#38BDF8]"
                      : isComplete
                        ? "bg-[#EF4444]"
                        : "bg-[#D4A843]"
                  }`}
                />
                <span className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#94A3B8] uppercase">
                  {statusLabel}
                </span>
              </div>
              <div className="mt-0.5 font-mono text-xl font-bold tracking-wider sm:text-2xl">
                <span
                  className={
                    isComplete
                      ? "text-[#FCA5A5]"
                      : isRunning
                        ? "text-[#38BDF8]"
                        : "text-[#F8FAFC]"
                  }
                >
                  {formatChronoTime(secondsLeft)}
                </span>
              </div>
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-md border border-[#D4A843]/25 bg-[#0F1420] px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider text-[#94A3B8] uppercase">
            <Lock className="h-3 w-3 text-[#D4A843]" />
            <span>Timekeeper Controlled</span>
          </div>
        </div>

        {/* Right: 4-Stage Horizontal Temporal Sprint Track */}
        <div className="grid flex-1 grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {SPRINT_TIMELINE_STAGES.map((item, idx) => {
            const isPrimary = idx === 0;
            const stageActive =
              (idx === 0 && isRunning) || (idx === 1 && isComplete);
            return (
              <div
                key={item.stage}
                className={`relative flex flex-col justify-center rounded-lg border px-3.5 py-2.5 transition-colors ${
                  stageActive || isPrimary
                    ? "border-[#38BDF8]/40 bg-[#0D1628]/90 shadow-[0_0_20px_rgba(56,189,248,0.08)]"
                    : "border-[#D4A843]/22 bg-[#090D16]/85"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[10px] font-bold tracking-wider uppercase ${
                      stageActive || isPrimary
                        ? "text-[#38BDF8]"
                        : "text-[#D4A843]"
                    }`}
                  >
                    {item.stage} • {item.duration}
                  </span>
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      stageActive
                        ? "animate-pulse bg-[#38BDF8]"
                        : isPrimary
                          ? "bg-[#38BDF8]/65"
                          : "bg-[#D4A843]/50"
                    }`}
                  />
                </div>
                <p className="mt-1 text-xs font-medium text-[#E2E8F0]">
                  {item.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
