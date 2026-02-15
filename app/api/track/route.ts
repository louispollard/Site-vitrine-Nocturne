import { NextRequest, NextResponse, userAgent } from "next/server";

const ALLOWED_EVENTS = new Set([
  "download_click",
  "download_redirect",
  "bars_lead_submit_success",
  "bars_lead_submit_error",
  "page_view",
  "web_vital"
]);

function sanitizeSmallText(value: unknown): string | undefined {
  if (typeof value !== "string") {
    return undefined;
  }

  const safe = value.trim().toLowerCase().replace(/[^a-z0-9_/-]/g, "");
  return safe.length ? safe.slice(0, 64) : undefined;
}

export async function POST(request: NextRequest) {
  try {
    const data = (await request.json()) as {
      event?: string;
      source?: string;
      reason?: string;
      metric?: string;
      value?: number;
      id?: string;
      sessionId?: string;
      referrer?: string;
      path?: string;
      ts?: number;
    };

    if (!data.event || !ALLOWED_EVENTS.has(data.event)) {
      return NextResponse.json({ message: "Invalid event." }, { status: 400 });
    }

    const agent = userAgent(request);
    const record = {
      event: data.event,
      source: sanitizeSmallText(data.source),
      reason: sanitizeSmallText(data.reason),
      metric: sanitizeSmallText(data.metric),
      value: typeof data.value === "number" && Number.isFinite(data.value) ? Number(data.value.toFixed(2)) : undefined,
      id: sanitizeSmallText(data.id),
      sessionId: sanitizeSmallText(data.sessionId),
      referrer: sanitizeSmallText(data.referrer),
      path: sanitizeSmallText(data.path),
      ts: typeof data.ts === "number" ? data.ts : Date.now(),
      os: agent.os.name ?? "Unknown",
      browser: agent.browser.name ?? "Unknown",
      device: agent.device.type ?? "Unknown"
    };

    console.info(`[track] ${JSON.stringify(record)}`);
    return NextResponse.json({ ok: true }, { status: 202 });
  } catch {
    return NextResponse.json({ message: "Invalid payload." }, { status: 400 });
  }
}
