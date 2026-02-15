#!/usr/bin/env node

import fs from "node:fs";
import { spawnSync } from "node:child_process";

const args = parseArgs(process.argv.slice(2));
const rawLogs = args.input ? readInputFile(args.input) : fetchLogsFromVercel(args);
const logRecords = parseJsonLines(rawLogs);
const events = extractTrackEvents(logRecords);
const report = aggregate(events);

printReport({
  ...report,
  logsCount: logRecords.length,
  eventsCount: events.length,
  since: args.since,
  sourceMode: args.input ? `file:${args.input}` : "vercel-cli"
});

function parseArgs(argv) {
  const options = {
    since: "7d",
    limit: "5000",
    environment: "production",
    project: "",
    input: ""
  };

  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    const value = argv[i + 1];

    if (token === "--since" && value) {
      options.since = value;
      i += 1;
    } else if (token === "--limit" && value) {
      options.limit = value;
      i += 1;
    } else if (token === "--environment" && value) {
      options.environment = value;
      i += 1;
    } else if (token === "--project" && value) {
      options.project = value;
      i += 1;
    } else if (token === "--input" && value) {
      options.input = value;
      i += 1;
    }
  }

  return options;
}

function readInputFile(path) {
  try {
    return fs.readFileSync(path, "utf8");
  } catch (error) {
    console.error(`Impossible de lire le fichier: ${path}`);
    console.error(error instanceof Error ? error.message : String(error));
    process.exit(1);
  }
}

function fetchLogsFromVercel(options) {
  const cmdArgs = [
    "vercel",
    "logs",
    "--json",
    "--no-follow",
    "--since",
    options.since,
    "--limit",
    options.limit,
    "--environment",
    options.environment
  ];

  if (options.project) {
    cmdArgs.push("--project", options.project);
  }

  const result = spawnSync("npx", cmdArgs, {
    encoding: "utf8",
    maxBuffer: 30 * 1024 * 1024
  });

  if (result.error) {
    console.error("Erreur pendant l'exécution de `npx vercel logs`.");
    console.error(result.error.message);
    process.exit(1);
  }

  if (result.status !== 0) {
    console.error("`npx vercel logs` a échoué.");
    console.error(result.stderr || result.stdout);
    process.exit(result.status ?? 1);
  }

  return result.stdout;
}

function parseJsonLines(text) {
  const lines = text.split(/\r?\n/);
  const records = [];

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line.startsWith("{")) {
      continue;
    }

    try {
      const obj = JSON.parse(line);
      records.push(obj);
    } catch {
      // Ignore non-JSON lines.
    }
  }

  return records;
}

function extractTrackEvents(logRecords) {
  const events = [];

  for (const log of logRecords) {
    if (typeof log?.message !== "string") {
      continue;
    }

    const markerIndex = log.message.indexOf("[track] ");
    if (markerIndex < 0) {
      continue;
    }

    const jsonPart = log.message.slice(markerIndex + "[track] ".length).trim();
    if (!jsonPart.startsWith("{")) {
      continue;
    }

    try {
      const payload = JSON.parse(jsonPart);
      events.push({
        ...payload,
        _logTimestamp: typeof log.timestamp === "number" ? log.timestamp : Date.now(),
        _requestPath: typeof log.requestPath === "string" ? log.requestPath : ""
      });
    } catch {
      // Ignore malformed payload.
    }
  }

  return events;
}

function aggregate(events) {
  const summary = {
    downloads: {
      clicks: 0,
      redirects: 0,
      clickBySource: new Map(),
      redirectBySource: new Map(),
      redirectByTarget: new Map()
    },
    bars: {
      success: 0,
      error: 0
    },
    pages: {
      views: 0,
      byPath: new Map()
    },
    vitals: {
      byMetric: new Map()
    }
  };

  for (const event of events) {
    const eventName = sanitizeKey(event.event, "unknown");
    const source = sanitizeKey(event.source, "unknown");

    if (eventName === "download_click") {
      summary.downloads.clicks += 1;
      increment(summary.downloads.clickBySource, source);
      continue;
    }

    if (eventName === "download_redirect") {
      const target = sanitizeKey(event.target, "unknown");
      summary.downloads.redirects += 1;
      increment(summary.downloads.redirectBySource, source);
      increment(summary.downloads.redirectByTarget, target);
      continue;
    }

    if (eventName === "bars_lead_submit_success") {
      summary.bars.success += 1;
      continue;
    }

    if (eventName === "bars_lead_submit_error") {
      summary.bars.error += 1;
      continue;
    }

    if (eventName === "page_view") {
      const path = sanitizePath(event.path);
      summary.pages.views += 1;
      increment(summary.pages.byPath, path);
      continue;
    }

    if (eventName === "web_vital") {
      const metric = sanitizeKey(event.metric, "unknown");
      const value =
        typeof event.value === "number" && Number.isFinite(event.value) ? event.value : null;

      if (value === null) {
        continue;
      }

      if (!summary.vitals.byMetric.has(metric)) {
        summary.vitals.byMetric.set(metric, []);
      }
      summary.vitals.byMetric.get(metric).push(value);
    }
  }

  return summary;
}

function printReport({
  logsCount,
  eventsCount,
  since,
  sourceMode,
  downloads,
  bars,
  pages,
  vitals
}) {
  const clickTop = topEntries(downloads.clickBySource, 8);
  const redirectTop = topEntries(downloads.redirectBySource, 8);
  const targetTop = topEntries(downloads.redirectByTarget, 8);
  const pageTop = topEntries(pages.byPath, 8);

  const redirectRate = percentage(downloads.redirects, downloads.clicks);
  const leadAttempts = bars.success + bars.error;
  const leadSuccessRate = percentage(bars.success, leadAttempts);

  console.log("");
  console.log("Nocturne KPI - Rapport");
  console.log("======================");
  console.log(`Source: ${sourceMode}`);
  console.log(`Fenêtre: ${since}`);
  console.log(`Logs parsés: ${logsCount}`);
  console.log(`Événements [track] parsés: ${eventsCount}`);
  console.log("");

  console.log("Téléchargement");
  console.log("-------------");
  console.log(`Clics CTA: ${downloads.clicks}`);
  console.log(`Redirections store: ${downloads.redirects}`);
  console.log(`Taux redirection / clic: ${redirectRate}`);
  printMap("Top sources clic", clickTop);
  printMap("Top sources redirection", redirectTop);
  printMap("Cibles redirection", targetTop);
  console.log("");

  console.log("Leads bars");
  console.log("----------");
  console.log(`Succès: ${bars.success}`);
  console.log(`Erreurs: ${bars.error}`);
  console.log(`Taux de succès: ${leadSuccessRate}`);
  console.log("");

  console.log("Pages vues");
  console.log("----------");
  console.log(`Total page_view: ${pages.views}`);
  printMap("Top pages", pageTop);
  console.log("");

  console.log("Web Vitals");
  console.log("----------");
  if (vitals.byMetric.size === 0) {
    console.log("- Aucun événement web_vital dans la fenêtre.");
  } else {
    const metrics = Array.from(vitals.byMetric.entries()).sort(([a], [b]) => a.localeCompare(b));
    for (const [metricName, values] of metrics) {
      const avg = average(values);
      const p75 = percentile(values, 0.75);
      console.log(`- ${metricName.toUpperCase()}: avg=${formatNumber(avg)} p75=${formatNumber(p75)} n=${values.length}`);
    }
  }
  console.log("");
}

function increment(map, key) {
  map.set(key, (map.get(key) ?? 0) + 1);
}

function topEntries(map, max) {
  return Array.from(map.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, max);
}

function sanitizeKey(value, fallback) {
  if (typeof value !== "string") {
    return fallback;
  }

  const safe = value.trim().toLowerCase();
  return safe.length ? safe : fallback;
}

function sanitizePath(value) {
  if (typeof value !== "string" || !value.startsWith("/")) {
    return "unknown";
  }

  return value.length > 64 ? `${value.slice(0, 64)}…` : value;
}

function percentage(part, total) {
  if (!total) {
    return "0.0%";
  }

  return `${((part / total) * 100).toFixed(1)}%`;
}

function printMap(title, entries) {
  if (entries.length === 0) {
    console.log(`- ${title}: n/a`);
    return;
  }

  console.log(`- ${title}:`);
  for (const [key, value] of entries) {
    console.log(`  - ${key}: ${value}`);
  }
}

function average(values) {
  if (!values.length) {
    return 0;
  }

  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function percentile(values, p) {
  if (!values.length) {
    return 0;
  }

  const sorted = [...values].sort((a, b) => a - b);
  const index = Math.ceil(p * sorted.length) - 1;
  return sorted[Math.max(0, Math.min(index, sorted.length - 1))];
}

function formatNumber(value) {
  return Number.isFinite(value) ? value.toFixed(2) : "0.00";
}

