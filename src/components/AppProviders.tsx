"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { OFFICIAL_PROBLEM_STATEMENTS } from "@/data/problemStatements";
import type { SprintTimerSnapshot } from "@/lib/timerStore";
import { ProblemStatement, ProblemStatus } from "@/types/problem";

const STORAGE_KEY = "pitchcraft_problem_statements_v4";
const STORE_EVENT = "pitchcraft-local-store-change";
const THEME_KEY = "pitchcraft_theme_v1";
const THEME_EVENT = "pitchcraft-theme-change";
const TIMER_CHANNEL = "pitchcraft_timer_sync";
const URL_TIMER_FALLBACK_KEY = "pitchcraft_url_timer_fallback_v1";

export type ChronosTheme = "dark" | "light";

function resolveWithUrlFallback(data: SprintTimerSnapshot): SprintTimerSnapshot {
  if (typeof window === "undefined") return data;

  // If server returned a real initialized state (from Redis or persistent Node server),
  // clear any fallback and always trust the server.
  if (data.updatedAtMs > 0 || data.status !== "idle") {
    try {
      window.sessionStorage.removeItem(URL_TIMER_FALLBACK_KEY);
    } catch {
      // Ignore
    }
    return data;
  }

  // Fallback for stateless serverless hosts without Redis when opened via Admin's Live Sync Link (?endsAt=...)
  try {
    const params = new URLSearchParams(window.location.search);
    const rawEndsAt = params.get("endsAt");
    const rawDur = params.get("dur");
    let endsAtMs = rawEndsAt ? Number(rawEndsAt) : NaN;
    let durationSeconds = rawDur ? Number(rawDur) : 3600;

    if (Number.isFinite(endsAtMs) && endsAtMs > 0) {
      window.sessionStorage.setItem(
        URL_TIMER_FALLBACK_KEY,
        JSON.stringify({ endsAtMs, durationSeconds })
      );
    } else {
      const saved = window.sessionStorage.getItem(URL_TIMER_FALLBACK_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as {
          endsAtMs?: number;
          durationSeconds?: number;
        };
        if (typeof parsed.endsAtMs === "number") endsAtMs = parsed.endsAtMs;
        if (typeof parsed.durationSeconds === "number") {
          durationSeconds = parsed.durationSeconds;
        }
      }
    }

    if (Number.isFinite(endsAtMs) && endsAtMs > 0) {
      const nowRef = data.serverNowMs || Date.now();
      const remainingSeconds = Math.max(
        0,
        Math.ceil((endsAtMs - nowRef) / 1000)
      );
      return {
        ...data,
        status: "running",
        durationSeconds:
          Number.isFinite(durationSeconds) && durationSeconds > 0
            ? durationSeconds
            : 3600,
        remainingSeconds,
        endsAtMs,
        isCompleted: remainingSeconds === 0,
      };
    }
  } catch {
    // Ignore URL/storage errors
  }

  return data;
}

export type RulesModalTab = "rules" | "slides";

const INITIAL_TIMER_SNAPSHOT: SprintTimerSnapshot = {
  status: "idle",
  durationSeconds: 3600,
  remainingSeconds: 3600,
  endsAtMs: null,
  updatedAtMs: 0,
  serverNowMs: 0,
  isCompleted: false,
  storageBackend: "local-file",
  isServerlessWithoutKv: false,
};

interface TimerSyncState {
  snapshot: SprintTimerSnapshot;
  clockOffsetMs: number;
  nowMs: number;
}

interface AppContextValue {
  statements: ProblemStatement[];
  hydrated: boolean;
  toggleStatementStatus: (id: string) => void;
  setStatementStatus: (id: string, status: ProblemStatus) => void;
  updateStatement: (updated: ProblemStatement) => void;
  addStatement: (created: ProblemStatement) => void;
  deleteStatement: (id: string) => void;
  resetToOfficial: () => void;
  isAdminAuthenticated: boolean;
  authChecked: boolean;
  loginAdmin: (
    email: string,
    password: string
  ) => Promise<{ ok: boolean; error?: string }>;
  logoutAdmin: () => Promise<void>;
  timerSnapshot: SprintTimerSnapshot;
  secondsLeft: number;
  timerLoading: boolean;
  controlTimer: (
    action: "start" | "pause" | "reset",
    durationMinutes?: number
  ) => Promise<{ ok: boolean; error?: string }>;
  rulesModalOpen: boolean;
  rulesModalTab: RulesModalTab;
  openRulesModal: (tab?: RulesModalTab) => void;
  closeRulesModal: () => void;
  resetSignal: number;
  triggerTimelineReset: () => void;
  theme: ChronosTheme;
  toggleTheme: () => void;
  setTheme: (next: ChronosTheme) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function parseStoredStatements(raw: string | null): ProblemStatement[] {
  if (!raw) return OFFICIAL_PROBLEM_STATEMENTS;
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed as ProblemStatement[];
    }
  } catch {
    return OFFICIAL_PROBLEM_STATEMENTS;
  }
  return OFFICIAL_PROBLEM_STATEMENTS;
}

function subscribeToStore(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(STORE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORE_EVENT, callback);
  };
}

function getStatementsSnapshot(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function subscribeHydration() {
  return () => {};
}

function subscribeTheme(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(THEME_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(THEME_EVENT, callback);
  };
}

function getThemeSnapshot(): ChronosTheme {
  if (typeof window === "undefined") return "dark";
  try {
    const stored = window.localStorage.getItem(THEME_KEY);
    if (stored === "light" || stored === "dark") return stored;
    return window.document.documentElement.dataset.theme === "light"
      ? "light"
      : "dark";
  } catch {
    return "dark";
  }
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  const hydrated = useSyncExternalStore(
    subscribeHydration,
    () => true,
    () => false
  );

  const theme = useSyncExternalStore<ChronosTheme>(
    subscribeTheme,
    getThemeSnapshot,
    () => "dark"
  );

  const rawStatements = useSyncExternalStore(
    subscribeToStore,
    getStatementsSnapshot,
    () => null
  );

  const statements = useMemo(
    () => parseStoredStatements(rawStatements),
    [rawStatements]
  );

  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);

  const [timerSync, setTimerSync] = useState<TimerSyncState>({
    snapshot: INITIAL_TIMER_SNAPSHOT,
    clockOffsetMs: 0,
    nowMs: 0,
  });
  const [timerLoading, setTimerLoading] = useState(true);

  const [rulesModalOpen, setRulesModalOpen] = useState(false);
  const [rulesModalTab, setRulesModalTab] = useState<RulesModalTab>("rules");
  const [resetSignal, setResetSignal] = useState(0);

  const applyTimerSnapshot = useCallback((rawData: SprintTimerSnapshot) => {
    const data = resolveWithUrlFallback(rawData);
    const clientNow = Date.now();
    const offset = data.serverNowMs ? data.serverNowMs - clientNow : 0;
    setTimerSync((prev) => {
      // Prevent a cold serverless instance returning uninitialized defaults (updatedAtMs === 0)
      // from overwriting an already-running/paused synced timer.
      if (
        prev.snapshot.updatedAtMs > 0 &&
        data.updatedAtMs < prev.snapshot.updatedAtMs
      ) {
        return prev;
      }
      return {
        snapshot: data,
        clockOffsetMs: offset,
        nowMs: clientNow,
      };
    });
    setTimerLoading(false);
  }, []);

  const fetchTimerSnapshot = useCallback(async () => {
    try {
      const res = await fetch(`/api/timer?ts=${Date.now()}`, {
        cache: "no-store",
        headers: { "Pragma": "no-cache" },
      });
      if (!res.ok) return;
      const data = (await res.json()) as SprintTimerSnapshot;
      applyTimerSnapshot(data);
    } catch {
      setTimerLoading(false);
    }
  }, [applyTimerSnapshot]);

  // Check server admin session + fetch initial global timer state
  useEffect(() => {
    let active = true;

    async function init() {
      try {
        const [sessionRes, timerRes] = await Promise.all([
          fetch(`/api/admin/session?ts=${Date.now()}`, { cache: "no-store" }),
          fetch(`/api/timer?ts=${Date.now()}`, {
            cache: "no-store",
            headers: { "Pragma": "no-cache" },
          }),
        ]);

        if (!active) return;

        if (sessionRes.ok) {
          const sessionData = (await sessionRes.json()) as {
            authenticated?: boolean;
          };
          setIsAdminAuthenticated(Boolean(sessionData.authenticated));
        }
        setAuthChecked(true);

        if (timerRes.ok) {
          const timerData = (await timerRes.json()) as SprintTimerSnapshot;
          applyTimerSnapshot(timerData);
        } else {
          setTimerLoading(false);
        }
      } catch {
        if (!active) return;
        setAuthChecked(true);
        setTimerLoading(false);
      }
    }

    init();

    // Poll every 5 seconds + sync on focus/visibility + BroadcastChannel
    const pollId = window.setInterval(fetchTimerSnapshot, 5000);
    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        void fetchTimerSnapshot();
      }
    };
    window.addEventListener("focus", fetchTimerSnapshot);
    document.addEventListener("visibilitychange", handleVisibility);

    let channel: BroadcastChannel | null = null;
    if (typeof BroadcastChannel !== "undefined") {
      channel = new BroadcastChannel(TIMER_CHANNEL);
      channel.onmessage = (event) => {
        if (event.data && typeof event.data === "object") {
          applyTimerSnapshot(event.data as SprintTimerSnapshot);
        } else {
          void fetchTimerSnapshot();
        }
      };
    }

    return () => {
      active = false;
      window.clearInterval(pollId);
      window.removeEventListener("focus", fetchTimerSnapshot);
      document.removeEventListener("visibilitychange", handleVisibility);
      channel?.close();
    };
  }, [applyTimerSnapshot, fetchTimerSnapshot]);

  // Local 500ms tick while running so countdown is smooth & exact
  useEffect(() => {
    if (timerSync.snapshot.status !== "running") return;
    const tickId = window.setInterval(() => {
      setTimerSync((prev) => ({
        ...prev,
        nowMs: Date.now(),
      }));
    }, 500);
    return () => window.clearInterval(tickId);
  }, [timerSync.snapshot.status]);

  const secondsLeft = useMemo(() => {
    const { snapshot, clockOffsetMs, nowMs } = timerSync;
    if (snapshot.status === "running" && snapshot.endsAtMs !== null) {
      const effectiveNow = (nowMs || snapshot.serverNowMs) + clockOffsetMs;
      return Math.max(0, Math.ceil((snapshot.endsAtMs - effectiveNow) / 1000));
    }
    return snapshot.remainingSeconds;
  }, [timerSync]);

  const persistStatements = useCallback((next: ProblemStatement[]) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(STORE_EVENT));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, []);

  const toggleStatementStatus = useCallback(
    (id: string) => {
      const next = statements.map((item) =>
        item.id === id
          ? {
              ...item,
              status: (item.status === "Active"
                ? "Hidden"
                : "Active") as ProblemStatus,
            }
          : item
      );
      persistStatements(next);
    },
    [statements, persistStatements]
  );

  const setStatementStatus = useCallback(
    (id: string, status: ProblemStatus) => {
      const next = statements.map((item) =>
        item.id === id ? { ...item, status } : item
      );
      persistStatements(next);
    },
    [statements, persistStatements]
  );

  const updateStatement = useCallback(
    (updated: ProblemStatement) => {
      const next = statements.map((item) =>
        item.id === updated.id ? updated : item
      );
      persistStatements(next);
    },
    [statements, persistStatements]
  );

  const addStatement = useCallback(
    (created: ProblemStatement) => {
      const next = [...statements, created];
      persistStatements(next);
    },
    [statements, persistStatements]
  );

  const deleteStatement = useCallback(
    (id: string) => {
      const next = statements.filter((item) => item.id !== id);
      persistStatements(next);
    },
    [statements, persistStatements]
  );

  const resetToOfficial = useCallback(() => {
    persistStatements(OFFICIAL_PROBLEM_STATEMENTS);
  }, [persistStatements]);

  const loginAdmin = useCallback(async (email: string, password: string) => {
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as {
          error?: string;
        };
        return {
          ok: false,
          error: data.error || "Invalid Timekeeper credentials.",
        };
      }
      setIsAdminAuthenticated(true);
      return { ok: true };
    } catch {
      return { ok: false, error: "Network error while signing in." };
    }
  }, []);

  const logoutAdmin = useCallback(async () => {
    try {
      await fetch("/api/admin/logout", { method: "POST" });
    } finally {
      setIsAdminAuthenticated(false);
    }
  }, []);

  const controlTimer = useCallback(
    async (
      action: "start" | "pause" | "reset",
      durationMinutes?: number
    ): Promise<{ ok: boolean; error?: string }> => {
      try {
        const res = await fetch("/api/timer", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action, durationMinutes }),
        });

        if (res.status === 401) {
          setIsAdminAuthenticated(false);
          return {
            ok: false,
            error: "Session expired. Please log in again as Timekeeper.",
          };
        }

        if (!res.ok) {
          const data = (await res.json().catch(() => ({}))) as {
            error?: string;
          };
          return {
            ok: false,
            error: data.error || "Unable to update sprint timer.",
          };
        }

        const data = (await res.json()) as SprintTimerSnapshot;
        applyTimerSnapshot(data);

        if (typeof BroadcastChannel !== "undefined") {
          const channel = new BroadcastChannel(TIMER_CHANNEL);
          channel.postMessage(data);
          channel.close();
        }

        return { ok: true };
      } catch {
        return { ok: false, error: "Network error updating timer." };
      }
    },
    [applyTimerSnapshot]
  );

  const openRulesModal = useCallback((tab: RulesModalTab = "rules") => {
    setRulesModalTab(tab);
    setRulesModalOpen(true);
  }, []);

  const closeRulesModal = useCallback(() => {
    setRulesModalOpen(false);
  }, []);

  const triggerTimelineReset = useCallback(() => {
    setResetSignal((prev) => prev + 1);
  }, []);

  const setTheme = useCallback((next: ChronosTheme) => {
    try {
      window.localStorage.setItem(THEME_KEY, next);
      window.document.documentElement.dataset.theme = next;
      window.dispatchEvent(new Event(THEME_EVENT));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [theme, setTheme]);

  const value = useMemo<AppContextValue>(
    () => ({
      statements,
      hydrated,
      toggleStatementStatus,
      setStatementStatus,
      updateStatement,
      addStatement,
      deleteStatement,
      resetToOfficial,
      isAdminAuthenticated,
      authChecked,
      loginAdmin,
      logoutAdmin,
      timerSnapshot: timerSync.snapshot,
      secondsLeft,
      timerLoading,
      controlTimer,
      rulesModalOpen,
      rulesModalTab,
      openRulesModal,
      closeRulesModal,
      resetSignal,
      triggerTimelineReset,
      theme,
      toggleTheme,
      setTheme,
    }),
    [
      statements,
      hydrated,
      toggleStatementStatus,
      setStatementStatus,
      updateStatement,
      addStatement,
      deleteStatement,
      resetToOfficial,
      isAdminAuthenticated,
      authChecked,
      loginAdmin,
      logoutAdmin,
      timerSync.snapshot,
      secondsLeft,
      timerLoading,
      controlTimer,
      rulesModalOpen,
      rulesModalTab,
      openRulesModal,
      closeRulesModal,
      resetSignal,
      triggerTimelineReset,
      theme,
      toggleTheme,
      setTheme,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppStore() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useAppStore must be used inside AppProviders");
  }
  return ctx;
}
