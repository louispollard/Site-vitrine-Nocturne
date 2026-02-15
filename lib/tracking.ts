"use client";

export type TrackingEvent =
  | "download_click"
  | "download_redirect"
  | "bars_lead_submit_success"
  | "bars_lead_submit_error"
  | "page_view"
  | "web_vital";

type TrackingMeta = {
  source?: string;
  reason?: string;
  metric?: string;
  value?: number;
  id?: string;
};

const ALLOWED_EVENTS: ReadonlySet<TrackingEvent> = new Set([
  "download_click",
  "download_redirect",
  "bars_lead_submit_success",
  "bars_lead_submit_error",
  "page_view",
  "web_vital"
]);

export function trackEvent(event: TrackingEvent, meta: TrackingMeta = {}) {
  if (typeof window === "undefined" || !ALLOWED_EVENTS.has(event)) {
    return;
  }

  const sessionId = getSessionId();
  const payload = {
    event,
    source: sanitizeSmallText(meta.source),
    reason: sanitizeSmallText(meta.reason),
    metric: sanitizeSmallText(meta.metric),
    value: typeof meta.value === "number" && Number.isFinite(meta.value) ? Number(meta.value.toFixed(2)) : undefined,
    id: sanitizeSmallText(meta.id),
    sessionId: sanitizeSmallText(sessionId),
    path: window.location.pathname,
    referrer: sanitizeReferrer(document.referrer),
    ts: Date.now()
  };

  const body = JSON.stringify(payload);

  if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
    try {
      const blob = new Blob([body], { type: "application/json" });
      const sent = navigator.sendBeacon("/api/track", blob);
      if (sent) {
        return;
      }
    } catch {
      // Fallback fetch below.
    }
  }

  void fetch("/api/track", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    keepalive: true
  }).catch(() => {
    // No-op: tracking must never break UX.
  });
}

function sanitizeSmallText(value: string | undefined): string | undefined {
  if (!value) {
    return undefined;
  }

  const safe = value.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "");
  return safe.length ? safe.slice(0, 48) : undefined;
}

function sanitizeReferrer(value: string): string | undefined {
  if (!value) {
    return undefined;
  }

  try {
    const url = new URL(value);
    return sanitizeSmallText(url.hostname.replace(/\./g, "_"));
  } catch {
    return undefined;
  }
}

function getSessionId(): string | undefined {
  try {
    const key = "nocturne_sid";
    const existing = window.sessionStorage.getItem(key);
    if (existing) {
      return existing;
    }

    const generated =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `sid_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 9)}`;

    window.sessionStorage.setItem(key, generated);
    return generated;
  } catch {
    return undefined;
  }
}
