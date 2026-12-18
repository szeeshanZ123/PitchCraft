"use client";

import React from "react";

export function ChronosBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[var(--chrono-bg)] transition-colors duration-300"
    >
      {/* Radial Depth & Aura */}
      <div
        className="absolute inset-0"
        style={{
          background: "var(--chrono-bg-radial)",
        }}
      />

      {/* Precision Temporal Coordinate Grid */}
      <svg
        className="absolute inset-0 h-full w-full"
        style={{ opacity: "var(--chrono-grid-opacity)" }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="chronos-grid"
            width="160"
            height="160"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 160 0 L 0 0 0 160"
              fill="none"
              stroke="var(--chrono-brass)"
              strokeWidth="0.6"
            />
            <circle
              cx="80"
              cy="80"
              r="38"
              fill="none"
              stroke="var(--chrono-cyan)"
              strokeWidth="0.45"
              strokeDasharray="2 6"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#chronos-grid)" />
      </svg>

      {/* Large Centered Hero Astrolabe / Chronometer Dial */}
      <div
        className="absolute left-1/2 top-[-120px] h-[640px] w-[640px] -translate-x-1/2 sm:top-[-100px] sm:h-[780px] sm:w-[780px]"
        style={{ opacity: "var(--chrono-dial-opacity)" }}
      >
        {/* Outer Rotating Brass Ring + Degree Tick Marks + Roman Numerals */}
        <svg
          viewBox="0 0 600 600"
          className="animate-spin-chronos absolute inset-0 h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="300"
            cy="300"
            r="282"
            stroke="var(--chrono-brass)"
            strokeWidth="1.4"
          />
          <circle
            cx="300"
            cy="300"
            r="268"
            stroke="var(--chrono-brass)"
            strokeWidth="0.9"
            strokeDasharray="4 6"
          />
          <circle
            cx="300"
            cy="300"
            r="228"
            stroke="var(--chrono-cyan)"
            strokeWidth="0.9"
            strokeOpacity="0.65"
          />

          {/* 60 Precision Degree / Minute Ticks */}
          {Array.from({ length: 60 }).map((_, idx) => {
            const isMajor = idx % 5 === 0;
            return (
              <line
                key={idx}
                x1="300"
                y1={isMajor ? 50 : 40}
                x2="300"
                y2="22"
                transform={`rotate(${idx * 6} 300 300)`}
                stroke={isMajor ? "var(--chrono-brass)" : "var(--chrono-muted)"}
                strokeWidth={isMajor ? "2" : "0.85"}
              />
            );
          })}

          {/* Gear Teeth Along Outer Rim */}
          {Array.from({ length: 36 }).map((_, idx) => (
            <line
              key={`tooth-${idx}`}
              x1="300"
              y1="18"
              x2="300"
              y2="8"
              transform={`rotate(${idx * 10} 300 300)`}
              stroke="var(--chrono-brass)"
              strokeWidth="3.5"
            />
          ))}

          {/* Cardinal Roman Numerals */}
          <text
            x="300"
            y="62"
            textAnchor="middle"
            fill="var(--chrono-brass)"
            fontSize="16"
            fontFamily="serif"
            fontWeight="700"
          >
            XII
          </text>
          <text
            x="538"
            y="306"
            textAnchor="middle"
            fill="var(--chrono-brass)"
            fontSize="16"
            fontFamily="serif"
            fontWeight="700"
          >
            III
          </text>
          <text
            x="300"
            y="548"
            textAnchor="middle"
            fill="var(--chrono-brass)"
            fontSize="16"
            fontFamily="serif"
            fontWeight="700"
          >
            VI
          </text>
          <text
            x="62"
            y="306"
            textAnchor="middle"
            fill="var(--chrono-brass)"
            fontSize="16"
            fontFamily="serif"
            fontWeight="700"
          >
            IX
          </text>
        </svg>

        {/* Counter-Rotating Inner Gear & Escapement */}
        <svg
          viewBox="0 0 600 600"
          className="animate-spin-chronos-reverse absolute inset-0 h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            cx="300"
            cy="300"
            r="190"
            stroke="var(--chrono-brass)"
            strokeWidth="1.1"
            strokeDasharray="10 6"
          />
          <circle
            cx="300"
            cy="300"
            r="142"
            stroke="var(--chrono-cyan)"
            strokeWidth="0.9"
            strokeDasharray="3 7"
            strokeOpacity="0.65"
          />
          <circle
            cx="300"
            cy="300"
            r="88"
            stroke="var(--chrono-brass)"
            strokeWidth="1.2"
          />
          {Array.from({ length: 8 }).map((_, idx) => (
            <line
              key={`spoke-${idx}`}
              x1="300"
              y1="264"
              x2="300"
              y2="110"
              transform={`rotate(${idx * 45} 300 300)`}
              stroke="var(--chrono-brass)"
              strokeWidth="0.9"
              strokeOpacity="0.55"
            />
          ))}
        </svg>

        {/* Sweeping Temporal Cyan Second-Hand */}
        <svg
          viewBox="0 0 600 600"
          className="animate-sweep-chronos absolute inset-0 h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <line
            x1="300"
            y1="336"
            x2="300"
            y2="46"
            stroke="var(--chrono-cyan)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle
            cx="300"
            cy="300"
            r="9"
            stroke="var(--chrono-cyan)"
            strokeWidth="1.8"
          />
          <circle cx="300" cy="300" r="3.5" fill="var(--chrono-brass)" />
        </svg>
      </div>

      {/* Bottom-left Subtle Secondary Escapement Gear */}
      <svg
        viewBox="0 0 420 420"
        className="animate-spin-chronos-reverse absolute -bottom-32 -left-28 h-[340px] w-[340px] opacity-[0.08] sm:h-[440px] sm:w-[440px]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          cx="210"
          cy="210"
          r="185"
          stroke="var(--chrono-brass)"
          strokeWidth="1.4"
        />
        <circle
          cx="210"
          cy="210"
          r="146"
          stroke="var(--chrono-cyan)"
          strokeWidth="1"
          strokeDasharray="10 6"
        />
        <circle
          cx="210"
          cy="210"
          r="92"
          stroke="var(--chrono-brass)"
          strokeWidth="1.2"
        />
        {Array.from({ length: 24 }).map((_, idx) => (
          <line
            key={idx}
            x1="210"
            y1="25"
            x2="210"
            y2="10"
            transform={`rotate(${idx * 15} 210 210)`}
            stroke="var(--chrono-brass)"
            strokeWidth="3"
          />
        ))}
      </svg>
    </div>
  );
}
