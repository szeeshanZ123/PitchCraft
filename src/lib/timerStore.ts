import fs from "fs";
import os from "os";
import path from "path";

export type SprintTimerStatus = "idle" | "running" | "paused";

export interface SprintTimerState {
  status: SprintTimerStatus;
  durationSeconds: number;
  remainingSeconds: number;
  endsAtMs: number | null;
  updatedAtMs: number;
}

export interface SprintTimerSnapshot extends SprintTimerState {
  serverNowMs: number;
  isCompleted: boolean;
  storageBackend: "redis" | "local-file";
  isServerlessWithoutKv: boolean;
}

export const DEFAULT_SPRINT_SECONDS = 3600; // 60 minutes

const REDIS_KEY = "pitchcraft:sprint_timer_v1";

const DEFAULT_STATE: SprintTimerState = {
  status: "idle",
  durationSeconds: DEFAULT_SPRINT_SECONDS,
  remainingSeconds: DEFAULT_SPRINT_SECONDS,
  endsAtMs: null,
  updatedAtMs: 0,
};

declare global {
  var __pitchcraftTimerState: SprintTimerState | undefined;
}

function getTimerFilePaths(): string[] {
  return [
    path.join(process.cwd(), ".pitchcraft-timer.json"),
    path.join(os.tmpdir(), "pitchcraft-timer.json"),
  ];
}

export function getRedisConfig(): { url: string; token: string } | null {
  const url =
    process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token =
    process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) {
    return { url: url.replace(/\/+$/, ""), token };
  }
  return null;
}

function sanitizeState(raw: unknown): SprintTimerState {
  if (!raw || typeof raw !== "object") return { ...DEFAULT_STATE };
  const obj = raw as Partial<SprintTimerState>;
  const status: SprintTimerStatus =
    obj.status === "running" || obj.status === "paused" || obj.status === "idle"
      ? obj.status
      : "idle";
  const durationSeconds =
    typeof obj.durationSeconds === "number" && obj.durationSeconds > 0
      ? Math.round(obj.durationSeconds)
      : DEFAULT_SPRINT_SECONDS;
  const remainingSeconds =
    typeof obj.remainingSeconds === "number" && obj.remainingSeconds >= 0
      ? Math.round(obj.remainingSeconds)
      : durationSeconds;
  const endsAtMs =
    typeof obj.endsAtMs === "number" && Number.isFinite(obj.endsAtMs)
      ? obj.endsAtMs
      : null;
  const updatedAtMs =
    typeof obj.updatedAtMs === "number" && Number.isFinite(obj.updatedAtMs)
      ? obj.updatedAtMs
      : 0;

  return {
    status,
    durationSeconds,
    remainingSeconds,
    endsAtMs,
    updatedAtMs,
  };
}

function readLocalState(): SprintTimerState {
  let newest: SprintTimerState = globalThis.__pitchcraftTimerState
    ? { ...globalThis.__pitchcraftTimerState }
    : { ...DEFAULT_STATE };

  for (const filePath of getTimerFilePaths()) {
    try {
      if (fs.existsSync(/*turbopackIgnore: true*/ filePath)) {
        const content = fs.readFileSync(/*turbopackIgnore: true*/ filePath, "utf8");
        const parsed = sanitizeState(JSON.parse(content));
        if (parsed.updatedAtMs >= newest.updatedAtMs) {
          newest = parsed;
        }
      }
    } catch {
      // Try next path
    }
  }

  globalThis.__pitchcraftTimerState = newest;
  return newest;
}

function writeLocalState(next: SprintTimerState): void {
  globalThis.__pitchcraftTimerState = next;
  const serialized = JSON.stringify(next);
  for (const filePath of getTimerFilePaths()) {
    try {
      fs.writeFileSync(/*turbopackIgnore: true*/ filePath, serialized, "utf8");
      return;
    } catch {
      // Fall back to tmpdir if cwd is read-only
    }
  }
}

export async function readTimerState(): Promise<SprintTimerState> {
  const redis = getRedisConfig();
  if (redis) {
    try {
      const res = await fetch(
        `${redis.url}/get/${encodeURIComponent(REDIS_KEY)}`,
        {
          headers: { Authorization: `Bearer ${redis.token}` },
          cache: "no-store",
        }
      );
      if (res.ok) {
        const json = (await res.json()) as { result?: string | null };
        if (json.result) {
          let decoded: unknown = JSON.parse(json.result);
          if (typeof decoded === "string") {
            decoded = JSON.parse(decoded);
          }
          const parsed = sanitizeState(decoded);
          globalThis.__pitchcraftTimerState = parsed;
          return parsed;
        }
      }
    } catch {
      // Fall back to local store
    }
  }
  return readLocalState();
}

export async function writeTimerState(next: SprintTimerState): Promise<void> {
  writeLocalState(next);
  const redis = getRedisConfig();
  if (redis) {
    try {
      await fetch(redis.url, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${redis.token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(["SET", REDIS_KEY, JSON.stringify(next)]),
        cache: "no-store",
      });
    } catch {
      // Local store still updated
    }
  }
}

export function buildTimerSnapshot(
  state: SprintTimerState
): SprintTimerSnapshot {
  const serverNowMs = Date.now();
  const hasRedis = Boolean(getRedisConfig());
  const isServerlessWithoutKv = !hasRedis && process.env.VERCEL === "1";

  let remainingSeconds = state.remainingSeconds;
  let isCompleted = false;

  if (state.status === "running" && state.endsAtMs !== null) {
    remainingSeconds = Math.max(
      0,
      Math.ceil((state.endsAtMs - serverNowMs) / 1000)
    );
    isCompleted = remainingSeconds === 0;
  } else if (state.status === "paused" && state.remainingSeconds === 0) {
    isCompleted = true;
  }

  return {
    ...state,
    remainingSeconds,
    serverNowMs,
    isCompleted,
    storageBackend: hasRedis ? "redis" : "local-file",
    isServerlessWithoutKv,
  };
}
