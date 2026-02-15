"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useReportWebVitals } from "next/web-vitals";
import { trackEvent } from "@/lib/tracking";

export function AnalyticsClient() {
  const pathname = usePathname();
  const lastPagePath = useRef<string | null>(null);

  useEffect(() => {
    if (lastPagePath.current === pathname) {
      return;
    }

    lastPagePath.current = pathname;
    trackEvent("page_view", { source: pathname });
  }, [pathname]);

  useReportWebVitals((metric) => {
    trackEvent("web_vital", {
      metric: metric.name,
      value: metric.value,
      id: metric.id,
      source: pathname
    });
  });

  return null;
}
