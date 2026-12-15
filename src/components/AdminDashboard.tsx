"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  Clock,
  Copy,
  Eye,
  EyeOff,
  LogOut,
  Pause,
  Pencil,
  Play,
  Plus,
  Radio,
  RotateCcw,
  Search,
  Trash2,
} from "lucide-react";
import { useAppStore } from "@/components/AppProviders";
import { AdminStatementModal } from "@/components/AdminStatementModal";
import { ProblemDetailModal } from "@/components/ProblemDetailModal";
import { formatChronoTime } from "@/components/TemporalHud";
import { DOMAIN_CATEGORIES } from "@/data/problemStatements";
import {
  DomainCategory,
  ProblemStatement,
  ProblemStatus,
} from "@/types/problem";

export function AdminDashboard() {
  const {
    statements,
    toggleStatementStatus,
    updateStatement,
    addStatement,
    deleteStatement,
    resetToOfficial,
    logoutAdmin,
    timerSnapshot,
    secondsLeft,
    controlTimer,
  } = useAppStore();

  const [searchQuery, setSearchQuery] = useState("");
  const [domainFilter, setDomainFilter] = useState<"ALL" | DomainCategory>(
    "ALL"
  );
  const [statusFilter, setStatusFilter] = useState<"ALL" | ProblemStatus>(
    "ALL"
  );
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingStatement, setEditingStatement] =
    useState<ProblemStatement | null>(null);
  const [previewStatement, setPreviewStatement] =
    useState<ProblemStatement | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [timerBusy, setTimerBusy] = useState(false);
  const [copiedSyncLink, setCopiedSyncLink] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2800);
  };

  const activeCount = useMemo(
    () => statements.filter((s) => s.status === "Active").length,
    [statements]
  );
  const hiddenCount = statements.length - activeCount;

  const isTimerRunning = timerSnapshot.status === "running" && secondsLeft > 0;
  const isTimerPaused = timerSnapshot.status === "paused" && secondsLeft > 0;
  const isTimerComplete =
    secondsLeft === 0 && timerSnapshot.status !== "idle";

  const handleTimerAction = async (action: "start" | "pause" | "reset") => {
    setTimerBusy(true);
    const res = await controlTimer(action);
    setTimerBusy(false);
    if (!res.ok) {
      showToast(res.error || "Failed to update timer.");
      return;
    }
    if (action === "start") {
      showToast(
        "Global 1-Hour Sprint Timer started! All participant devices are now synced."
      );
    } else if (action === "pause") {
      showToast("Global Sprint Timer paused across all devices.");
    } else {
      showToast("Global Sprint Timer reset to 01 : 00 : 00.");
    }
  };

  const handleCopySyncLink = async () => {
    if (!timerSnapshot.endsAtMs) return;
    const url = `${window.location.origin}/?endsAt=${timerSnapshot.endsAtMs}&dur=${timerSnapshot.durationSeconds || 3600}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedSyncLink(true);
      showToast("Copied Live Synced Link! Anyone opening this link sees the exact remaining time.");
      setTimeout(() => setCopiedSyncLink(false), 2400);
    } catch {
      showToast(`Share this link: ${url}`);
    }
  };

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return statements.filter((ps) => {
      if (domainFilter !== "ALL" && ps.domain !== domainFilter) return false;
      if (statusFilter !== "ALL" && ps.status !== statusFilter) return false;
      if (!q) return true;
      return (
        ps.id.toLowerCase().includes(q) ||
        ps.title.toLowerCase().includes(q) ||
        ps.domain.toLowerCase().includes(q)
      );
    });
  }, [statements, searchQuery, domainFilter, statusFilter]);

  const handleOpenAdd = () => {
    setEditingStatement(null);
    setEditorOpen(true);
  };

  const handleOpenEdit = (ps: ProblemStatement) => {
    setEditingStatement(ps);
    setEditorOpen(true);
  };

  const handleSaveStatement = (ps: ProblemStatement, isNew: boolean) => {
    if (isNew) {
      addStatement(ps);
      showToast(`Added ${ps.id} to the Timeline.`);
    } else {
      updateStatement(ps);
      showToast(`Updated ${ps.id}.`);
    }
    setEditorOpen(false);
  };

  const handleReset = () => {
    resetToOfficial();
    setConfirmReset(false);
    showToast("Restored all 10 official Pitch Craft problem statements.");
  };

  return (
    <div className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
      {/* Top Control Header */}
      <div className="rounded-xl border border-[#D4A843]/35 bg-[#0F1420]/95 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.7)] backdrop-blur-md sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-wider text-[#94A3B8] transition-colors hover:text-[#38BDF8]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>BACK TO LIVE PROBLEM TIMELINE</span>
            </Link>
            <h1 className="mt-2 font-serif text-2xl font-extrabold tracking-wide text-[#D4A843] uppercase sm:text-3xl">
              TIMEKEEPER&apos;S CONTROL ROOM
            </h1>
            <p className="mt-1 text-xs text-[#94A3B8] sm:text-sm">
              Control the global 1-hour sprint countdown across all devices,
              toggle live PS visibility, or edit briefs.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleOpenAdd}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-[#D4A843] px-3.5 py-2 font-mono text-xs font-bold text-[#07090E] shadow-md transition-colors hover:bg-[#F59E0B]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>ADD STATEMENT</span>
            </button>

            {confirmReset ? (
              <div className="flex items-center gap-2 rounded-md border border-[#EF4444]/55 bg-[#1B0F14] px-3 py-1.5">
                <span className="font-mono text-[11px] text-[#FCA5A5]">
                  Restore 10 official?
                </span>
                <button
                  type="button"
                  onClick={handleReset}
                  className="cursor-pointer rounded bg-[#B91C1C] px-2 py-0.5 font-mono text-[11px] font-bold text-white hover:bg-[#DC2626]"
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="cursor-pointer font-mono text-[11px] text-[#94A3B8] hover:text-white"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#D4A843]/40 bg-[#07090E] px-3 py-2 font-mono text-xs font-semibold text-[#CBD5E1] transition-colors hover:border-[#D4A843] hover:text-[#D4A843]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset to Official 10 PS</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => void logoutAdmin()}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#EF4444]/45 bg-[#991B1B]/20 px-3 py-2 font-mono text-xs font-semibold text-[#FCA5A5] transition-colors hover:bg-[#991B1B]/35"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="mt-5 grid grid-cols-3 gap-3 border-t border-[#D4A843]/20 pt-4">
          <div className="rounded-lg border border-[#D4A843]/25 bg-[#07090E] px-3.5 py-2.5">
            <span className="font-mono text-[10px] tracking-wider text-[#94A3B8] uppercase">
              Total Logged
            </span>
            <p className="mt-0.5 font-mono text-xl font-bold text-[#F8FAFC]">
              {statements.length}
            </p>
          </div>
          <div className="rounded-lg border border-[#38BDF8]/35 bg-[#0D1628] px-3.5 py-2.5">
            <span className="font-mono text-[10px] tracking-wider text-[#7DD3FC] uppercase">
              Active (Live)
            </span>
            <p className="mt-0.5 font-mono text-xl font-bold text-[#38BDF8]">
              {activeCount}
            </p>
          </div>
          <div className="rounded-lg border border-[#D4A843]/25 bg-[#07090E] px-3.5 py-2.5">
            <span className="font-mono text-[10px] tracking-wider text-[#94A3B8] uppercase">
              Hidden
            </span>
            <p className="mt-0.5 font-mono text-xl font-bold text-[#D4A843]">
              {hiddenCount}
            </p>
          </div>
        </div>
      </div>

      {/* Global Sprint Chronometer Control Panel (Admin-Only) */}
      <div className="mt-6 rounded-xl border border-[#38BDF8]/35 bg-[#0D1628]/90 p-5 shadow-[0_18px_48px_rgba(0,0,0,0.65)] backdrop-blur-md sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#38BDF8]/50 bg-[#07090E] text-[#38BDF8] shadow-[0_0_20px_rgba(56,189,248,0.2)]">
              <Clock className="h-6 w-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-serif text-base font-bold tracking-wider text-[#D4A843] uppercase sm:text-lg">
                  GLOBAL SPRINT CHRONOMETER
                </h2>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase ${
                    isTimerRunning
                      ? "border-[#38BDF8]/50 bg-[#38BDF8]/15 text-[#7DD3FC]"
                      : isTimerPaused
                        ? "border-[#D4A843]/50 bg-[#D4A843]/15 text-[#FDE68A]"
                        : isTimerComplete
                          ? "border-[#EF4444]/50 bg-[#991B1B]/25 text-[#FCA5A5]"
                          : "border-[#64748B]/40 bg-[#07090E] text-[#94A3B8]"
                  }`}
                >
                  <Radio
                    className={`h-3 w-3 ${isTimerRunning ? "animate-pulse" : ""}`}
                  />
                  <span>
                    {isTimerRunning
                      ? "LIVE ON ALL DEVICES"
                      : isTimerPaused
                        ? "PAUSED"
                        : isTimerComplete
                          ? "COMPLETE"
                          : "IDLE"}
                  </span>
                </span>
              </div>

              <p className="mt-1 text-xs text-[#CBD5E1]">
                Only Timekeepers can start, pause, or reset the clock. Any
                participant who opens the site later automatically receives the
                exact remaining time.
              </p>
              {timerSnapshot.isServerlessWithoutKv && (
                <p className="mt-2 rounded border border-[#EF4444]/40 bg-[#991B1B]/20 px-2.5 py-1.5 font-mono text-[11px] text-[#FCA5A5]">
                  Vercel Serverless detected without KV/Redis: connect Upstash
                  Redis (<code>KV_REST_API_URL</code> &amp;{" "}
                  <code>KV_REST_API_TOKEN</code>) in Vercel Storage so all
                  serverless instances share the same live timer.
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="rounded-lg border border-[#D4A843]/30 bg-[#07090E] px-4 py-2 font-mono text-2xl font-bold tracking-wider text-[#38BDF8] sm:text-3xl">
              {formatChronoTime(secondsLeft)}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {isTimerRunning ? (
                <button
                  type="button"
                  disabled={timerBusy}
                  onClick={() => void handleTimerAction("pause")}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#D4A843]/60 bg-[#D4A843]/15 px-3.5 py-2.5 font-mono text-xs font-bold tracking-wider text-[#FDE68A] uppercase transition-colors hover:bg-[#D4A843]/25 disabled:opacity-50"
                >
                  <Pause className="h-3.5 w-3.5" />
                  <span>Pause Timer</span>
                </button>
              ) : (
                <button
                  type="button"
                  disabled={timerBusy}
                  onClick={() => void handleTimerAction("start")}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-[#38BDF8] px-4 py-2.5 font-mono text-xs font-bold tracking-wider text-[#07090E] uppercase shadow-[0_0_20px_rgba(56,189,248,0.3)] transition-colors hover:bg-[#7DD3FC] disabled:opacity-50"
                >
                  <Play className="h-3.5 w-3.5" />
                  <span>
                    {isTimerPaused
                      ? "Resume Sprint Timer"
                      : "Start 1-Hour Sprint"}
                  </span>
                </button>
              )}

              <button
                type="button"
                disabled={timerBusy}
                onClick={() => void handleTimerAction("reset")}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#D4A843]/40 bg-[#07090E] px-3.5 py-2.5 font-mono text-xs font-semibold tracking-wider text-[#D4A843] uppercase transition-colors hover:border-[#D4A843] hover:bg-[#D4A843]/10 disabled:opacity-50"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset (60:00)</span>
              </button>

              {isTimerRunning && timerSnapshot.endsAtMs && (
                <button
                  type="button"
                  onClick={() => void handleCopySyncLink()}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#38BDF8]/45 bg-[#0D1628] px-3.5 py-2.5 font-mono text-xs font-semibold tracking-wider text-[#7DD3FC] uppercase transition-colors hover:border-[#38BDF8] hover:bg-[#38BDF8]/15"
                >
                  {copiedSyncLink ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copied Link!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Synced Link</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Toast */}
      {toastMessage && (
        <div className="mt-4 rounded-lg border border-[#38BDF8]/45 bg-[#0D1628] px-4 py-2.5 font-mono text-xs text-[#7DD3FC]">
          {toastMessage}
        </div>
      )}

      {/* Filter & Statement Table/Cards */}
      <div className="mt-6 rounded-xl border border-[#D4A843]/30 bg-[#0F1420]/90 p-4 shadow-xl sm:p-6">
        <div className="flex flex-col gap-3 border-b border-[#D4A843]/20 pb-4 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#D4A843]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by ID or title..."
              className="w-full rounded-md border border-[#D4A843]/35 bg-[#07090E] py-2 pl-9 pr-3 text-xs text-[#F8FAFC] placeholder-[#64748B] focus:border-[#38BDF8] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={domainFilter}
              onChange={(e) =>
                setDomainFilter(e.target.value as "ALL" | DomainCategory)
              }
              className="rounded-md border border-[#D4A843]/35 bg-[#07090E] px-3 py-2 font-mono text-xs text-[#F8FAFC] focus:border-[#38BDF8] focus:outline-none"
            >
              <option value="ALL">All Domains</option>
              {DOMAIN_CATEGORIES.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as "ALL" | ProblemStatus)
              }
              className="rounded-md border border-[#D4A843]/35 bg-[#07090E] px-3 py-2 font-mono text-xs text-[#F8FAFC] focus:border-[#38BDF8] focus:outline-none"
            >
              <option value="ALL">All Statuses</option>
              <option value="Active">Active Only</option>
              <option value="Hidden">Hidden Only</option>
            </select>
          </div>
        </div>

        <div className="mt-4 space-y-3">
          {filtered.map((ps) => {
            const isActive = ps.status === "Active";
            return (
              <div
                key={ps.id}
                className="flex flex-col justify-between gap-4 rounded-lg border border-[#D4A843]/22 bg-[#07090E]/90 p-4 transition-colors hover:border-[#38BDF8]/50 sm:flex-row sm:items-center"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded border border-[#D4A843]/40 bg-[#0F1420] px-2 py-0.5 font-mono text-xs font-bold text-[#FDE68A]">
                      {ps.id}
                    </span>
                    <span className="rounded border border-[#38BDF8]/25 bg-[#38BDF8]/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#7DD3FC]">
                      {ps.domain}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold text-white ${
                        isActive ? "bg-[#15803D]" : "bg-[#52525B]"
                      }`}
                    >
                      {ps.status}
                    </span>
                  </div>
                  <h3 className="mt-2 font-serif text-sm font-bold text-[#F8FAFC] sm:text-base">
                    {ps.title}
                  </h3>
                  <p className="mt-1 line-clamp-1 text-xs text-[#94A3B8]">
                    {ps.summary}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      toggleStatementStatus(ps.id);
                      showToast(
                        `${ps.id} is now ${isActive ? "Hidden" : "Active"}.`
                      );
                    }}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                      isActive
                        ? "border-[#D4A843]/40 bg-[#141A29] text-[#FDE68A] hover:border-[#D4A843]"
                        : "border-[#15803D]/60 bg-[#15803D]/20 text-[#86EFAC] hover:bg-[#15803D]/35"
                    }`}
                  >
                    {isActive ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" />
                        <span>Hide</span>
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" />
                        <span>Activate</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setPreviewStatement(ps)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#38BDF8]/30 bg-[#0D1628] px-3 py-1.5 font-mono text-xs text-[#7DD3FC] hover:border-[#38BDF8]"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>Preview</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleOpenEdit(ps)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#D4A843]/45 bg-[#D4A843]/10 px-3 py-1.5 font-mono text-xs font-semibold text-[#D4A843] hover:bg-[#D4A843]/20"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    <span>Edit</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      deleteStatement(ps.id);
                      showToast(`Removed ${ps.id} from timeline.`);
                    }}
                    aria-label={`Delete ${ps.id}`}
                    className="inline-flex cursor-pointer items-center rounded-md border border-[#EF4444]/40 bg-[#991B1B]/15 p-1.5 text-[#FCA5A5] hover:bg-[#991B1B]/35"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}

          {filtered.length === 0 && (
            <div className="rounded-lg border border-dashed border-[#D4A843]/30 py-10 text-center font-mono text-xs text-[#94A3B8]">
              No problem statements match your current admin filter.
            </div>
          )}
        </div>
      </div>

      <AdminStatementModal
        isOpen={editorOpen}
        initialStatement={editingStatement}
        existingIds={statements.map((s) => s.id)}
        onClose={() => setEditorOpen(false)}
        onSave={handleSaveStatement}
      />

      <ProblemDetailModal
        statement={previewStatement}
        onClose={() => setPreviewStatement(null)}
      />
    </div>
  );
}
