import { NextResponse } from "next/server";
import { connection } from "next/server";
import { isServerAdminAuthenticated } from "@/lib/adminAuth";

export async function GET() {
  await connection();
  const authenticated = await isServerAdminAuthenticated();
  return NextResponse.json(
    { authenticated },
    { headers: { "Cache-Control": "no-store, no-cache, must-revalidate" } }
  );
}
