export type ExternalNewsSource = "kun.uz" | "sports.uz";

export type ExternalNewsItem = {
  title: string;
  url: string;
  source: ExternalNewsSource;
};

function absolutize(base: string, href: string) {
  try {
    return new URL(href, base).toString();
  } catch {
    return href;
  }
}

function decodeHtml(s: string) {
  return (
    s
      .replaceAll("&amp;", "&")
      .replaceAll("&quot;", '"')
      .replaceAll("&#39;", "'")
      .replaceAll("&lt;", "<")
      .replaceAll("&gt;", ">")
      // nbsp -> normal space
      .replaceAll("&nbsp;", " ")
  );
}

function stripTags(s: string) {
  return s.replaceAll(/<[^>]*>/g, " ");
}

function normalizeSpace(s: string) {
  return s.replaceAll(/\s+/g, " ").trim();
}

function extractAnchors(html: string) {
  const anchors: Array<{ href: string; text: string }> = [];
  const re = /<a\s+[^>]*href\s*=\s*"([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) {
    const href = m[1] ?? "";
    const rawText = m[2] ?? "";
    const text = normalizeSpace(decodeHtml(stripTags(rawText)));
    if (!href || !text) continue;
    anchors.push({ href, text });
  }
  return anchors;
}

export async function getKunUzNews(limit = 12): Promise<ExternalNewsItem[]> {
  const base = "https://m.kun.uz";
  const url = `${base}/uz/`;
  const res = await fetch(url, {
    headers: {
      "user-agent": "Mozilla/5.0 (compatible; Next.js server)",
      accept: "text/html,application/xhtml+xml",
    },
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error(`Kun.uz fetch failed: ${res.status}`);
  const html = await res.text();

  const out: ExternalNewsItem[] = [];
  for (const a of extractAnchors(html)) {
    // Example: /uz/news/123456
    if (!/\/uz\/news\//i.test(a.href)) continue;
    const abs = absolutize("https://kun.uz", a.href);
    out.push({ title: a.text, url: abs, source: "kun.uz" });
    if (out.length >= limit) break;
  }
  if (out.length === 0) throw new Error("Kun.uz parse returned 0 items");
  return out;
}

export async function getSportsUzNews(limit = 12): Promise<ExternalNewsItem[]> {
  const base = "https://sports.uz";
  const res = await fetch(base, {
    headers: {
      "user-agent": "Mozilla/5.0 (compatible; Next.js server)",
      accept: "text/html,application/xhtml+xml",
    },
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error(`Sports.uz fetch failed: ${res.status}`);
  const html = await res.text();

  const out: ExternalNewsItem[] = [];
  for (const a of extractAnchors(html)) {
    // Sports.uz articles commonly contain /news/ in the path.
    if (!/\/news\//i.test(a.href)) continue;
    const abs = absolutize(base, a.href);
    out.push({ title: a.text, url: abs, source: "sports.uz" });
    if (out.length >= limit) break;
  }
  if (out.length === 0) throw new Error("Sports.uz parse returned 0 items");
  return out;
}

export async function getExternalNews(opts?: {
  source?: ExternalNewsSource | "all";
  limit?: number;
}): Promise<ExternalNewsItem[]> {
  const source = opts?.source ?? "all";
  const limit = opts?.limit ?? 18;

  if (source === "kun.uz") return await getKunUzNews(limit);
  if (source === "sports.uz") return await getSportsUzNews(limit);

  const per = Math.max(4, Math.ceil(limit / 2));
  const [kun, sports] = await Promise.allSettled([getKunUzNews(per), getSportsUzNews(per)]);
  const merged: ExternalNewsItem[] = [
    ...(kun.status === "fulfilled" ? kun.value : []),
    ...(sports.status === "fulfilled" ? sports.value : []),
  ];
  if (merged.length === 0) {
    const kunErr = kun.status === "rejected" ? String(kun.reason) : "";
    const sportsErr = sports.status === "rejected" ? String(sports.reason) : "";
    throw new Error(`External news failed. kun.uz=${kunErr} sports.uz=${sportsErr}`);
  }

  // Interleave sources for a nicer feed
  const bySource: Record<ExternalNewsSource, ExternalNewsItem[]> = {
    "kun.uz": merged.filter((x) => x.source === "kun.uz"),
    "sports.uz": merged.filter((x) => x.source === "sports.uz"),
  };
  const out: ExternalNewsItem[] = [];
  while (out.length < limit && (bySource["kun.uz"].length || bySource["sports.uz"].length)) {
    const k = bySource["kun.uz"].shift();
    if (k) out.push(k);
    if (out.length >= limit) break;
    const s = bySource["sports.uz"].shift();
    if (s) out.push(s);
  }
  return out.slice(0, limit);
}

