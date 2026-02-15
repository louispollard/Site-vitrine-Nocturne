import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";

const baseUrl = SITE_URL.replace(/\/$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/bars", "/clients", "/nocturnes", "/mentions-legales", "/confidentialite"].map(
    (path) => ({
      url: `${baseUrl}${path}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: path === "" ? 1 : 0.8
    })
  );
}
