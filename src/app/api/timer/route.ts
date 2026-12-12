import { NextResponse } from "next/server";
import { connection } from "next/server";
import { isServerAdminAuthenticated } from "@/lib/adminAuth";
import {
  buildTimerSnapshot,
  DEFAULT_SPRINT_SECONDS,
  readTimerState,
  SprintTimerState,
  writeTimerState,
} from "@/lib/timerStore";

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate",
};

export async function GET() {
  await connection();
  const state = await readTimerState();
  return NextResponse.json(buildTimerSnapshot(state), {
    headers: NO_STORE_HEADERS,
  });
}

export async function POST(request: Request) {
  await connection();
  const authenticated = await isServerAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json(
      { error: "Unauthorized. Only the Timekeeper (Admin) can control the sprint timer." },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  try {
    const body = (await request.json()) as {
      action?: "start" | "pause" | "reset";
      durationMinutes?: number;
    };

    const current = await readTimerState();
    const now = Date.now();
    let next: SprintTimerState = { ...current };

    if (body.action === "start") {
      if (current.status === "running" && current.endsAtMs && current.endsAtMs > now) {
        // Already running; return current snapshot cleanly
        return NextResponse.json(buildTimerSnapshot(current), {
          headers: NO_STORE_HEADERS,
        });
      }

      const baseDuration =
        typeof body.durationMinutes === "number" &&
        body.durationMinutes >= 1 &&
        body.durationMinutes <= 240
          ? Math.round(body.durationMinutes * 60)
          : current.durationSeconds || DEFAULT_SPRINT_SECONDS;

      const secondsToRun =
        current.status === "paused" && current.remainingSeconds > 0
          ? current.remainingSeconds
          : baseDuration;

      next = {
        status: "running",
        durationSeconds: baseDuration,
        remainingSeconds: secondsToRun,
        endsAtMs: now + secondsToRun * 1000,
        updatedAtMs: now,
      };
    } else if (body.action === "pause") {
      if (current.status === "running" && current.endsAtMs !== null) {
        const remaining = Math.max(
          0,
          Math.ceil((current.endsAtMs - now) / 1000)
        );
        next = {
          ...current,
          status: "paused",
          remainingSeconds: remaining,
          endsAtMs: null,
          updatedAtMs: now,
        };
      }
    } else if (body.action === "reset") {
      const targetDuration =
        typeof body.durationMinutes === "number" &&
        body.durationMinutes >= 1 &&
        body.durationMinutes <= 240
          ? Math.round(body.durationMinutes * 60)
          : current.durationSeconds || DEFAULT_SPRINT_SECONDS;

      next = {
        status: "idle",
        durationSeconds: targetDuration,
        remainingSeconds: targetDuration,
        endsAtMs: null,
        updatedAtMs: now,
      };
    } else {
      return NextResponse.json(
        { error: "Invalid timer action." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    await writeTimerState(next);
    return NextResponse.json(buildTimerSnapshot(next), {
      headers: NO_STORE_HEADERS,
    });
  } catch {
    return NextResponse.json(
      { error: "Malformed request body." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }
}
