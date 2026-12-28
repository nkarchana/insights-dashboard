import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { queryMetrics } from "@/lib/metrics";
import { COOKIE_NAME, isValidSession } from "@/lib/session";

export async function GET(request: Request) {
  const cookieStore = await cookies();
  if (!(await isValidSession(cookieStore.get(COOKIE_NAME)?.value))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const page = Number(searchParams.get("page") ?? "1");
  const pageSize = Number(searchParams.get("pageSize") ?? "10");

  return NextResponse.json(queryMetrics({ page, pageSize }));
}
