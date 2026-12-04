"use client";

import React, { useEffect, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { SPRINT_TIMELINE_STAGES } from "@/data/problemStatements";

const TOTAL_SPRINT_SECONDS = 3600; // 60 minutes

function formatChronoTime(totalSeconds: number) {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  return `${String(hrs).padStart(2, "0")} : ${String(mins).padStart(
    2,
    "0"
  )} : ${String(secs).padStart(2, "0")}`;
}

export function TemporalHud() {
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_SPRINT_SECONDS);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isRunning]);

  const elapsed = TOTAL_SPRINT_SECONDS - secondsLeft;
  const secondHandDeg = (elapsed % 60) * 6;
  const minuteHandDeg = ((elapsed / 60) % 60) * 6;

  const handleToggle = () => {
    if (secondsLeft === 0) {
      setSecondsLeft(TOTAL_SPRINT_SECONDS);
      setIsRunning(true);
      return;
    }
    setIsRunning((prev) => !prev);
  };

  const handleReset = () => {
    setIsRunning(false);
    setSecondsLeft(TOTAL_SPRINT_SECONDS);
  };

  return (
    <div className="mx-auto mt-7 max-w-7xl rounded-xl border border-[#D4A843]/30 bg-[#0F1420]/90 p-4 shadow-[0_16px_48px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(56,189,248,0.12)] backdrop-blur-md sm:px-6 sm:py-4">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        {/* Left: Digital + Analog Sprint Clock Widget */}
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
                      : "bg-[#D4A843]"
                  }`}
                />
                <span className="font-mono text-[10px] font-semibold tracking-[0.18em] text-[#94A3B8] uppercase">
                  {isRunning
                    ? "SPRINT CHRONOMETER • LIVE"
                    : secondsLeft === 0
                      ? "TIMEBOX COMPLETE"
                      : "1-HOUR SPRINT CLOCK"}
                </span>
              </div>
              <div className="mt-0.5 font-mono text-xl font-bold tracking-wider text-[#F8FAFC] sm:text-2xl">
                <span className="text-[#38BDF8]">
                  {formatChronoTime(secondsLeft)}
                </span>
              </div>
            </div>
          </div>

          {/* Demo Timer Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleToggle}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-2.5 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-[#7DD3FC] transition-colors hover:border-[#38BDF8] hover:bg-[#38BDF8]/20"
            >
              {isRunning ? (
                <>
                  <Pause className="h-3 w-3" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="h-3 w-3" />
                  <span>Start Demo Timer</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleReset}
              title="Reset Demo Timer"
              aria-label="Reset Demo Timer"
              className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[#D4A843]/35 bg-[#141A29] px-2.5 py-1.5 font-mono text-[11px] font-medium text-[#D4A843] transition-colors hover:border-[#D4A843] hover:bg-[#D4A843]/15"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Right: 4-Stage Horizontal Temporal Sprint Track */}
        <div className="grid flex-1 grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {SPRINT_TIMELINE_STAGES.map((item, idx) => {
            const isPrimary = idx === 0;
            return (
              <div
                key={item.stage}
                className={`relative flex flex-col justify-center rounded-lg border px-3.5 py-2.5 transition-colors ${
                  isPrimary
                    ? "border-[#38BDF8]/40 bg-[#0D1628]/90 shadow-[0_0_20px_rgba(56,189,248,0.08)]"
                    : "border-[#D4A843]/22 bg-[#090D16]/85"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[10px] font-bold tracking-wider uppercase ${
                      isPrimary ? "text-[#38BDF8]" : "text-[#D4A843]"
                    }`}
                  >
                    {item.stage} • {item.duration}
                  </span>
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isPrimary
                        ? "animate-pulse bg-[#38BDF8]"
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
