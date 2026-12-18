"use client";

import React, { useEffect, useState } from "react";
import { Save, X } from "lucide-react";
import { DOMAIN_CATEGORIES } from "@/data/problemStatements";
import {
  DomainCategory,
  ProblemStatement,
  ProblemStatus,
} from "@/types/problem";

interface AdminStatementModalProps {
  isOpen: boolean;
  initialStatement: ProblemStatement | null;
  existingIds: string[];
  onClose: () => void;
  onSave: (statement: ProblemStatement, isNew: boolean) => void;
}

function AdminStatementForm({
  initialStatement,
  existingIds,
  onClose,
  onSave,
}: Omit<AdminStatementModalProps, "isOpen">) {
  const isNew = !initialStatement;

  const [id, setId] = useState(
    initialStatement?.id ??
      `PC-CUSTOM-${String(existingIds.length + 1).padStart(2, "0")}`
  );
  const [domain, setDomain] = useState<DomainCategory>(
    initialStatement?.domain ?? "AI / ML"
  );
  const [status, setStatus] = useState<ProblemStatus>(
    initialStatement?.status ?? "Active"
  );
  const [title, setTitle] = useState(initialStatement?.title ?? "");
  const [leadQuote, setLeadQuote] = useState(
    initialStatement?.leadQuote ?? ""
  );
  const [summary, setSummary] = useState(initialStatement?.summary ?? "");
  const [challengeBrief, setChallengeBrief] = useState(
    initialStatement?.challengeBrief ?? ""
  );
  const [realWorldContext, setRealWorldContext] = useState(
    initialStatement?.realWorldContext ?? ""
  );
  const [beneficiaries, setBeneficiaries] = useState(
    initialStatement?.beneficiaries ?? ""
  );
  const [expectedSolution, setExpectedSolution] = useState(
    initialStatement?.expectedSolution ??
      "Present a conceptual 8-slide (+1 optional spare, max 9 slides) blind-judged deck covering system architecture, user workflow, technical feasibility, and real-world impact—no working code required."
  );
  const [focusAreas, setFocusAreas] = useState<
    [string, string, string, string, string]
  >(
    initialStatement
      ? ([...initialStatement.focusAreas] as [
          string,
          string,
          string,
          string,
          string,
        ])
      : [
          "Clear problem framing and target user validation.",
          "End-to-end conceptual architecture and technical workflow.",
          "Key differentiating features and usability design.",
          "Practical feasibility, constraints, and edge-case handling.",
          "Scalability roadmap and measurable beneficiary impact.",
        ]
  );
  const [error, setError] = useState("");

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  const handleFocusChange = (index: number, value: string) => {
    const next = [...focusAreas] as [string, string, string, string, string];
    next[index] = value;
    setFocusAreas(next);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanId = id.trim().toUpperCase();
    if (!cleanId) {
      setError("Problem Statement ID is required.");
      return;
    }
    if (isNew && existingIds.some((item) => item.toUpperCase() === cleanId)) {
      setError(`Statement ID "${cleanId}" already exists.`);
      return;
    }
    if (!title.trim() || !summary.trim() || !challengeBrief.trim()) {
      setError("Title, Summary, and Challenge Brief are required.");
      return;
    }
    if (focusAreas.some((area) => !area.trim())) {
      setError("Please fill all 5 Key Pitch Focus Areas.");
      return;
    }

    const formattedQuote = leadQuote.trim()
      ? leadQuote.trim()
      : `"${summary.trim()}"`;

    onSave(
      {
        id: cleanId,
        domain,
        status,
        title: title.trim(),
        leadQuote: formattedQuote,
        summary: summary.trim(),
        challengeBrief: challengeBrief.trim(),
        realWorldContext: realWorldContext.trim() || summary.trim(),
        beneficiaries: beneficiaries.trim() || "Defined target users",
        expectedSolution: expectedSolution.trim(),
        focusAreas: focusAreas.map((a) => a.trim()) as [
          string,
          string,
          string,
          string,
          string,
        ],
        isOfficial: initialStatement?.isOfficial ?? false,
      },
      isNew
    );
  };

  return (
    <div
      className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-[var(--chrono-border-strong)] bg-[var(--chrono-surface-solid)] text-[var(--chrono-text)]"
      style={{ boxShadow: "var(--chrono-shadow)" }}
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex items-center justify-between border-b border-[var(--chrono-border)] bg-[var(--chrono-panel)] px-5 py-4">
        <h2 className="font-serif text-base font-bold tracking-wider text-[var(--chrono-brass)] uppercase">
          {isNew
            ? "ADD NEW PROBLEM STATEMENT"
            : `EDIT STATEMENT • ${initialStatement.id}`}
        </h2>
        <button
          type="button"
          onClick={onClose}
          className="cursor-pointer rounded p-1 text-[var(--chrono-muted)] hover:bg-[var(--chrono-brass-soft)] hover:text-[var(--chrono-text)]"
          aria-label="Close editor"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex-1 space-y-4 overflow-y-auto p-5 sm:p-6"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="block font-mono text-[11px] font-semibold text-[var(--chrono-text-soft)] uppercase">
              PS ID
            </label>
            <input
              type="text"
              value={id}
              disabled={!isNew}
              onChange={(e) => setId(e.target.value)}
              className="mt-1 w-full rounded-md border border-[var(--chrono-border)] bg-[var(--chrono-panel)] px-3 py-2 font-mono text-xs text-[var(--chrono-text)] focus:border-[var(--chrono-cyan)] focus:outline-none disabled:opacity-60"
            />
          </div>

          <div>
            <label className="block font-mono text-[11px] font-semibold text-[var(--chrono-text-soft)] uppercase">
              Domain
            </label>
            <select
              value={domain}
              onChange={(e) => setDomain(e.target.value as DomainCategory)}
              className="mt-1 w-full rounded-md border border-[var(--chrono-border)] bg-[var(--chrono-panel)] px-3 py-2 font-mono text-xs text-[var(--chrono-text)] focus:border-[var(--chrono-cyan)] focus:outline-none"
            >
              {DOMAIN_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-mono text-[11px] font-semibold text-[var(--chrono-text-soft)] uppercase">
              Visibility Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as ProblemStatus)}
              className="mt-1 w-full rounded-md border border-[var(--chrono-border)] bg-[var(--chrono-panel)] px-3 py-2 font-mono text-xs text-[var(--chrono-text)] focus:border-[var(--chrono-cyan)] focus:outline-none"
            >
              <option value="Active">Active (Visible on Timeline)</option>
              <option value="Hidden">Hidden (Withheld)</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block font-mono text-[11px] font-semibold text-[var(--chrono-text-soft)] uppercase">
            Title
          </label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Vernacular Voice Assistant for Essential Public Services"
            className="mt-1 w-full rounded-md border border-[var(--chrono-border)] bg-[var(--chrono-panel)] px-3 py-2 text-sm text-[var(--chrono-text)] focus:border-[var(--chrono-cyan)] focus:outline-none"
          />
        </div>

        <div>
          <label className="block font-mono text-[11px] font-semibold text-[var(--chrono-text-soft)] uppercase">
            Lead Quote (2-Sentence Modal Hook)
          </label>
          <textarea
            rows={2}
            value={leadQuote}
            onChange={(e) => setLeadQuote(e.target.value)}
            className="mt-1 w-full rounded-md border border-[var(--chrono-border)] bg-[var(--chrono-panel)] px-3 py-2 text-xs text-[var(--chrono-text)] focus:border-[var(--chrono-cyan)] focus:outline-none"
          />
        </div>

        <div>
          <label className="block font-mono text-[11px] font-semibold text-[var(--chrono-text-soft)] uppercase">
            Card Summary (3-Line Preview)
          </label>
          <textarea
            rows={3}
            required
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            className="mt-1 w-full rounded-md border border-[var(--chrono-border)] bg-[var(--chrono-panel)] px-3 py-2 text-xs text-[var(--chrono-text)] focus:border-[var(--chrono-cyan)] focus:outline-none"
          />
        </div>

        <div>
          <label className="block font-mono text-[11px] font-semibold text-[var(--chrono-text-soft)] uppercase">
            The Challenge Brief (Full Description)
          </label>
          <textarea
            rows={4}
            required
            value={challengeBrief}
            onChange={(e) => setChallengeBrief(e.target.value)}
            className="mt-1 w-full rounded-md border border-[var(--chrono-border)] bg-[var(--chrono-panel)] px-3 py-2 text-xs text-[var(--chrono-text)] focus:border-[var(--chrono-cyan)] focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block font-mono text-[11px] font-semibold text-[var(--chrono-text-soft)] uppercase">
              Real-World Context
            </label>
            <textarea
              rows={3}
              value={realWorldContext}
              onChange={(e) => setRealWorldContext(e.target.value)}
              className="mt-1 w-full rounded-md border border-[var(--chrono-border)] bg-[var(--chrono-panel)] px-3 py-2 text-xs text-[var(--chrono-text)] focus:border-[var(--chrono-cyan)] focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-mono text-[11px] font-semibold text-[var(--chrono-text-soft)] uppercase">
              Target Beneficiaries
            </label>
            <textarea
              rows={3}
              value={beneficiaries}
              onChange={(e) => setBeneficiaries(e.target.value)}
              className="mt-1 w-full rounded-md border border-[var(--chrono-border)] bg-[var(--chrono-panel)] px-3 py-2 text-xs text-[var(--chrono-text)] focus:border-[var(--chrono-cyan)] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block font-mono text-[11px] font-semibold text-[var(--chrono-text-soft)] uppercase">
            Expected Solution Direction (1-Hour Pitch Scope)
          </label>
          <textarea
            rows={3}
            value={expectedSolution}
            onChange={(e) => setExpectedSolution(e.target.value)}
            className="mt-1 w-full rounded-md border border-[var(--chrono-border)] bg-[var(--chrono-panel)] px-3 py-2 text-xs text-[var(--chrono-text)] focus:border-[var(--chrono-cyan)] focus:outline-none"
          />
        </div>

        <div className="space-y-2">
          <label className="block font-mono text-[11px] font-semibold text-[var(--chrono-brass)] uppercase">
            Key Pitch Focus Areas (5 Points)
          </label>
          {focusAreas.map((area, index) => (
            <div key={index} className="flex items-center gap-2">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--chrono-brass-soft)] font-mono text-xs font-bold text-[var(--chrono-brass)]">
                {index + 1}
              </span>
              <input
                type="text"
                required
                value={area}
                onChange={(e) => handleFocusChange(index, e.target.value)}
                className="w-full rounded-md border border-[var(--chrono-border)] bg-[var(--chrono-panel)] px-3 py-1.5 text-xs text-[var(--chrono-text)] focus:border-[var(--chrono-cyan)] focus:outline-none"
              />
            </div>
          ))}
        </div>

        {error && (
          <div className="rounded-md border border-[var(--chrono-danger-border)] bg-[var(--chrono-danger-bg)] px-3 py-2 text-xs text-[var(--chrono-danger-title)]">
            {error}
          </div>
        )}

        <div className="flex items-center justify-end gap-3 border-t border-[var(--chrono-border-subtle)] pt-4">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-md border border-[var(--chrono-border)] px-4 py-2 font-mono text-xs text-[var(--chrono-text-soft)] hover:bg-[var(--chrono-panel)]"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[var(--chrono-brass-btn-bg)] px-4 py-2 font-mono text-xs font-bold text-[var(--chrono-brass-btn-text)] hover:bg-[var(--chrono-brass-btn-hover)]"
          >
            <Save className="h-3.5 w-3.5" />
            <span>{isNew ? "CREATE STATEMENT" : "SAVE CHANGES"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}

export function AdminStatementModal({
  isOpen,
  initialStatement,
  existingIds,
  onClose,
  onSave,
}: AdminStatementModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 backdrop-blur-sm sm:p-6"
      style={{ backgroundColor: "var(--chrono-modal-backdrop)" }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <AdminStatementForm
        key={initialStatement?.id ?? "new-statement"}
        initialStatement={initialStatement}
        existingIds={existingIds}
        onClose={onClose}
        onSave={onSave}
      />
    </div>
  );
}
