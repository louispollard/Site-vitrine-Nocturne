export const APP_NAME = "Nocturne";

export const LINKTREE_URL =
  process.env.NEXT_PUBLIC_LINKTREE_URL ??
  "https://linktr.ee/nocturneappp?utm_source=linktree_profile_share&ltsid=12d02c81-ccb3-4337-b46b-ebeb69b0db82";

export const INSTAGRAM_URL =
  process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "https://instagram.com/nocturne_app";

export const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "louis.pollard@nocturneapp.fr";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://nocturne-codex.vercel.app";

export const DOWNLOAD_PATH = "/telecharger";
export const DOWNLOAD_URL = `${SITE_URL.replace(/\/$/, "")}${DOWNLOAD_PATH}`;
