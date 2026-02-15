import { NextRequest, NextResponse, userAgent } from "next/server";
import { LINKTREE_URL } from "@/lib/constants";

const DEFAULT_APPLE_APP_URL = "https://apps.apple.com/fr/app/nocturne-app/id6755367180";
const DEFAULT_GOOGLE_PLAY_URL = "https://play.google.com/store/apps/details?id=com.malauryd.nocturne";

function toHttpUrl(value: string | undefined): string | null {
  if (!value) {
    return null;
  }

  try {
    const url = new URL(value.trim());
    if (url.protocol !== "http:" && url.protocol !== "https:") {
      return null;
    }
    return url.toString();
  } catch {
    return null;
  }
}

type RedirectTarget = "ios" | "android" | "fallback";

function sanitizeSource(value: string | null): string | "unknown" {
  if (!value) {
    return "unknown";
  }

  const safe = value.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "");
  return safe.length ? safe.slice(0, 48) : "unknown";
}

function getDestination(request: NextRequest): { url: string; target: RedirectTarget } {
  const appleUrl =
    toHttpUrl(process.env.APPLE_APP_URL) ??
    toHttpUrl(process.env.NEXT_PUBLIC_APPLE_APP_URL) ??
    toHttpUrl(DEFAULT_APPLE_APP_URL);
  const playUrl =
    toHttpUrl(process.env.GOOGLE_PLAY_URL) ??
    toHttpUrl(process.env.NEXT_PUBLIC_GOOGLE_PLAY_URL) ??
    toHttpUrl(DEFAULT_GOOGLE_PLAY_URL);
  const fallback = toHttpUrl(LINKTREE_URL) ?? "https://linktr.ee/nocturneappp";

  const { os } = userAgent(request);
  const ua = request.headers.get("user-agent") ?? "";

  const isIos = os.name?.toLowerCase() === "ios" || /iPhone|iPad|iPod/i.test(ua);
  const isAndroid = os.name?.toLowerCase() === "android" || /Android/i.test(ua);

  if (isIos && appleUrl) {
    return { url: appleUrl, target: "ios" };
  }

  if (isAndroid && playUrl) {
    return { url: playUrl, target: "android" };
  }

  return { url: fallback, target: "fallback" };
}

export function GET(request: NextRequest) {
  const destination = getDestination(request);
  const source = sanitizeSource(request.nextUrl.searchParams.get("src"));

  console.info(
    `[track] ${JSON.stringify({
      event: "download_redirect",
      source,
      target: destination.target,
      ts: Date.now()
    })}`
  );

  const response = NextResponse.redirect(destination.url, 307);
  response.headers.set("Cache-Control", "no-store, no-cache, max-age=0, must-revalidate");
  response.headers.set("Pragma", "no-cache");
  response.headers.set("Vary", "User-Agent");
  return response;
}
