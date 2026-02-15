"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";
import { DOWNLOAD_PATH } from "@/lib/constants";
import { trackEvent } from "@/lib/tracking";

type DownloadLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  source: string;
  placement?: "inline" | "sticky";
};

export function DownloadLink({
  source,
  placement = "inline",
  onClick,
  ...props
}: DownloadLinkProps) {
  const href = `${DOWNLOAD_PATH}?src=${encodeURIComponent(source)}`;

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    trackEvent("download_click", { source });
    onClick?.(event);
  }

  return (
    <Link
      {...props}
      href={href}
      onClick={handleClick}
      data-download-cta={placement}
    />
  );
}
