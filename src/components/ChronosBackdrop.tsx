"use client";

import React from "react";

export function ChronosBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#07090E]"
    >
      {/* Deep Temporal Obsidian + Radial Midnight-Blue & Brass Depth */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 85% 52% at 50% 0%, rgba(13, 19, 34, 0.96) 0%, rgba(7, 9, 14, 0) 75%), radial-gradient(circle at 50% 18%, rgba(212, 168, 67, 0.09) 0%, transparent 48%), radial-gradient(circle at 82% 24%, rgba(56, 189, 248, 0.065) 0%, transparent 42%), radial-gradient(circle at 18% 76%, rgba(212, 168, 67, 0.06) 0%, transparent 44%)",
        }}
      />

      {/* Precision Temporal Coordinate Grid */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.045]"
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
              stroke="#D4A843"
              strokeWidth="0.6"
            />
            <circle
              cx="80"
              cy="80"
              r="38"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="0.45"
              strokeDasharray="2 6"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#chronos-grid)" />
      </svg>

      {/* Large Centered Hero Astrolabe / Chronometer Dial */}
      <div className="absolute left-1/2 top-[-120px] h-[640px] w-[640px] -translate-x-1/2 opacity-[0.14] sm:top-[-100px] sm:h-[780px] sm:w-[780px]">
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
            stroke="#D4A843"
            strokeWidth="1.4"
          />
          <circle
            cx="300"
            cy="300"
            r="268"
            stroke="#D4A843"
            strokeWidth="0.9"
            strokeDasharray="4 6"
          />
          <circle
            cx="300"
            cy="300"
            r="228"
            stroke="#38BDF8"
            strokeWidth="0.9"
            strokeOpacity="0.65"
          />

          {/* 60 Precision Degree / Minute Ticks */}
          {Array.from({ length: 60 }).map((_, idx) => {
            const angle = (idx * 6 * Math.PI) / 180;
            const isMajor = idx % 5 === 0;
            const r1 = isMajor ? 250 : 260;
            const r2 = 278;
            return (
              <line
                key={idx}
                x1={300 + r1 * Math.cos(angle)}
                y1={300 + r1 * Math.sin(angle)}
                x2={300 + r2 * Math.cos(angle)}
                y2={300 + r2 * Math.sin(angle)}
                stroke={isMajor ? "#D4A843" : "#94A3B8"}
                strokeWidth={isMajor ? "2" : "0.85"}
              />
            );
          })}

          {/* Gear Teeth Along Outer Rim */}
          {Array.from({ length: 36 }).map((_, idx) => {
            const angle = (idx * 10 * Math.PI) / 180;
            return (
              <line
                key={`tooth-${idx}`}
                x1={300 + 282 * Math.cos(angle)}
                y1={300 + 282 * Math.sin(angle)}
                x2={300 + 292 * Math.cos(angle)}
                y2={300 + 292 * Math.sin(angle)}
                stroke="#D4A843"
                strokeWidth="3.5"
              />
            );
          })}

          {/* Cardinal Roman Numerals */}
          <text
            x="300"
            y="62"
            textAnchor="middle"
            fill="#D4A843"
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
            fill="#D4A843"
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
            fill="#D4A843"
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
            fill="#D4A843"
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
            stroke="#D4A843"
            strokeWidth="1.1"
            strokeDasharray="10 6"
          />
          <circle
            cx="300"
            cy="300"
            r="142"
            stroke="#38BDF8"
            strokeWidth="0.9"
            strokeDasharray="3 7"
            strokeOpacity="0.65"
          />
          <circle cx="300" cy="300" r="88" stroke="#D4A843" strokeWidth="1.2" />
          {Array.from({ length: 8 }).map((_, idx) => {
            const angle = (idx * 45 * Math.PI) / 180;
            return (
              <line
                key={`spoke-${idx}`}
                x1={300 + 36 * Math.cos(angle)}
                y1={300 + 36 * Math.sin(angle)}
                x2={300 + 190 * Math.cos(angle)}
                y2={300 + 190 * Math.sin(angle)}
                stroke="#D4A843"
                strokeWidth="0.9"
                strokeOpacity="0.55"
              />
            );
          })}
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
            stroke="#38BDF8"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="300" cy="300" r="9" stroke="#38BDF8" strokeWidth="1.8" />
          <circle cx="300" cy="300" r="3.5" fill="#D4A843" />
        </svg>
      </div>

      {/* Bottom-left Subtle Secondary Escapement Gear */}
      <svg
        viewBox="0 0 420 420"
        className="animate-spin-chronos-reverse absolute -bottom-32 -left-28 h-[340px] w-[340px] opacity-[0.06] sm:h-[440px] sm:w-[440px]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="210" cy="210" r="185" stroke="#D4A843" strokeWidth="1.4" />
        <circle
          cx="210"
          cy="210"
          r="146"
          stroke="#38BDF8"
          strokeWidth="1"
          strokeDasharray="10 6"
        />
        <circle cx="210" cy="210" r="92" stroke="#D4A843" strokeWidth="1.2" />
        {Array.from({ length: 24 }).map((_, idx) => {
          const angle = (idx * 15 * Math.PI) / 180;
          return (
            <line
              key={idx}
              x1={210 + 185 * Math.cos(angle)}
              y1={210 + 185 * Math.sin(angle)}
              x2={210 + 200 * Math.cos(angle)}
              y2={210 + 200 * Math.sin(angle)}
              stroke="#D4A843"
              strokeWidth="3"
            />
          );
        })}
      </svg>
    </div>
  );
}
