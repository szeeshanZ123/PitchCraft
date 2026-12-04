"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { OFFICIAL_PROBLEM_STATEMENTS } from "@/data/problemStatements";
import { ProblemStatement, ProblemStatus } from "@/types/problem";

const STORAGE_KEY = "pitchcraft_problem_statements_v1";
const ADMIN_AUTH_KEY = "pitchcraft_admin_authenticated_v1";
const STORE_EVENT = "pitchcraft-local-store-change";

export type RulesModalTab = "rules" | "slides";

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
  loginAdmin: (email: string, password: string) => boolean;
  logoutAdmin: () => void;
  rulesModalOpen: boolean;
  rulesModalTab: RulesModalTab;
  openRulesModal: (tab?: RulesModalTab) => void;
  closeRulesModal: () => void;
  resetSignal: number;
  triggerTimelineReset: () => void;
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

function getAuthSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(ADMIN_AUTH_KEY) === "true";
  } catch {
    return false;
  }
}

function subscribeHydration() {
  return () => {};
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  const hydrated = useSyncExternalStore(
    subscribeHydration,
    () => true,
    () => false
  );

  const rawStatements = useSyncExternalStore(
    subscribeToStore,
    getStatementsSnapshot,
    () => null
  );

  const isAdminAuthenticated = useSyncExternalStore(
    subscribeToStore,
    getAuthSnapshot,
    () => false
  );

  const statements = useMemo(
    () => parseStoredStatements(rawStatements),
    [rawStatements]
  );

  const [rulesModalOpen, setRulesModalOpen] = useState(false);
  const [rulesModalTab, setRulesModalTab] = useState<RulesModalTab>("rules");
  const [resetSignal, setResetSignal] = useState(0);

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

  const loginAdmin = useCallback((email: string, password: string) => {
    const validEmail = email.trim().toLowerCase() === "admin@tantrautsav.in";
    const validPassword = password === "pitchcraft2026";
    if (validEmail && validPassword) {
      try {
        window.localStorage.setItem(ADMIN_AUTH_KEY, "true");
        window.dispatchEvent(new Event(STORE_EVENT));
      } catch {
        // Ignore storage errors
      }
      return true;
    }
    return false;
  }, []);

  const logoutAdmin = useCallback(() => {
    try {
      window.localStorage.removeItem(ADMIN_AUTH_KEY);
      window.dispatchEvent(new Event(STORE_EVENT));
    } catch {
      // Ignore storage errors
    }
  }, []);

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
      loginAdmin,
      logoutAdmin,
      rulesModalOpen,
      rulesModalTab,
      openRulesModal,
      closeRulesModal,
      resetSignal,
      triggerTimelineReset,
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
      loginAdmin,
      logoutAdmin,
      rulesModalOpen,
      rulesModalTab,
      openRulesModal,
      closeRulesModal,
      resetSignal,
      triggerTimelineReset,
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
