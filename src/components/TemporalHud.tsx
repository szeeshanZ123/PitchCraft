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
    <div
      className="mx-auto mt-7 max-w-7xl rounded-xl border border-[var(--chrono-border)] bg-[var(--chrono-surface)] p-4 backdrop-blur-md transition-colors sm:px-6 sm:py-4"
      style={{ boxShadow: "var(--chrono-shadow)" }}
    >
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        {/* Left: Read-Only Synced Digital + Analog Sprint Clock Widget */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-[var(--chrono-border)] bg-[var(--chrono-panel)] px-4 py-3 sm:justify-start">
          <div className="flex items-center gap-3.5">
            {/* Analog Chronometer Mini Dial */}
            <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[var(--chrono-border-strong)] bg-[var(--chrono-panel-alt)] shadow-[0_0_18px_var(--chrono-cyan-soft)]">
              <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none">
                <circle
                  cx="24"
                  cy="24"
                  r="20"
                  stroke="var(--chrono-brass)"
                  strokeOpacity="0.5"
                  strokeWidth="1"
                  strokeDasharray="2 3"
                />
                {/* Minute hand */}
                <line
                  x1="24"
                  y1="24"
                  x2="24"
                  y2="11"
                  stroke="var(--chrono-brass)"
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
                  stroke="var(--chrono-cyan)"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  transform={`rotate(${secondHandDeg} 24 24)`}
                />
                <circle cx="24" cy="24" r="2.2" fill="var(--chrono-cyan)" />
              </svg>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span
                  className={`h-2 w-2 rounded-full ${
                    isRunning
                      ? "animate-pulse bg-[var(--chrono-cyan)] shadow-[0_0_8px_var(--chrono-cyan)]"
                      : isComplete
                        ? "bg-[#EF4444]"
                        : "bg-[var(--chrono-brass)]"
                  }`}
                />
                <span className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[var(--chrono-muted)] uppercase">
                  {statusLabel}
                </span>
              </div>
              <div className="mt-0.5 font-mono text-xl font-bold tracking-wider sm:text-2xl">
                <span
                  className={
                    isComplete
                      ? "text-[var(--chrono-danger-title)]"
                      : isRunning
                        ? "text-[var(--chrono-cyan)]"
                        : "text-[var(--chrono-text)]"
                  }
                >
                  {formatChronoTime(secondsLeft)}
                </span>
              </div>
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-md border border-[var(--chrono-border)] bg-[var(--chrono-surface-solid)] px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider text-[var(--chrono-muted)] uppercase">
            <Lock className="h-3 w-3 text-[var(--chrono-brass)]" />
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
                    ? "border-[var(--chrono-cyan-border)] bg-[var(--chrono-panel-alt)] shadow-[0_0_20px_var(--chrono-cyan-soft)]"
                    : "border-[var(--chrono-border-subtle)] bg-[var(--chrono-panel)]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[10px] font-bold tracking-wider uppercase ${
                      stageActive || isPrimary
                        ? "text-[var(--chrono-cyan-text)]"
                        : "text-[var(--chrono-brass)]"
                    }`}
                  >
                    {item.stage} • {item.duration}
                  </span>
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      stageActive
                        ? "animate-pulse bg-[var(--chrono-cyan)]"
                        : isPrimary
                          ? "bg-[var(--chrono-cyan)] opacity-70"
                          : "bg-[var(--chrono-brass)] opacity-55"
                    }`}
                  />
                </div>
                <p className="mt-1 text-xs font-medium text-[var(--chrono-text)]">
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
