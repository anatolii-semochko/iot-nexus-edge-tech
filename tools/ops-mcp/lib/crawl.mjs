// The link crawl: walks a site's own HTML pages from a start URL, checks every
// link and resource they reference (same-origin always, external on request)
// and every #fragment against the target page's ids.
import { probe } from "./http.mjs";

const ATTR = /\s(?:href|src)\s*=\s*(["'])(.*?)\1/gi;
const ID = /\s(?:id|name)\s*=\s*(["'])(.*?)\1/gi;
const TAG = /<[a-zA-Z][^>]*>/g; // a real tag - escaped markup in text (&lt;a href=...) is not one
const SKIP = /^(?:mailto:|tel:|javascript:|data:|blob:|about:)/i;

const decode = (s) =>
  s.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");

// the HTML without the parts whose markup is text, not links (code samples, scripts' bodies)
const markup = (html) => html.replace(/<(script|style|template)\b[^>]*>[\s\S]*?<\/\1>/gi, (m) => m.slice(0, m.indexOf(">") + 1));

async function pool(items, size, fn) {
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(size, items.length) }, async () => {
      while (next < items.length) await fn(items[next++]);
    }),
  );
}

export async function crawl(start, { maxPages = 300, checkExternal = false, concurrency = 6 } = {}) {
  const origin = new URL(start).origin;
  const pages = new Map(); // url without the fragment -> { status, ids: Set | null }
  const refs = new Map(); // url without the fragment -> Set of the pages referencing it
  const fragments = []; // { target, fragment, from }
  const queue = [new URL(start).href.split("#")[0]];
  const queued = new Set(queue);
  const resources = new Map(); // a checked non-page url -> result

  const addRef = (url, from) => {
    if (!refs.has(url)) refs.set(url, new Set());
    refs.get(url).add(from);
  };

  while (queue.length && pages.size < maxPages) {
    const batch = queue.splice(0, Math.min(concurrency, maxPages - pages.size));
    await Promise.all(
      batch.map(async (url) => {
        const r = await probe(url);
        const page = { status: r.status ?? r.error, ids: null };
        pages.set(url, page);
        if (r.location) {
          page.location = new URL(r.location, url).href;
          await r.res?.body?.cancel();
          const next = page.location.split("#")[0];
          if (next.startsWith(origin) && !queued.has(next)) {
            queued.add(next);
            queue.push(next);
          }
          return;
        }
        if (!r.res || r.status >= 400 || !(r.contentType ?? "").includes("text/html")) {
          await r.res?.body?.cancel();
          return;
        }
        const html = markup(await r.res.text());
        const tags = html.match(TAG) ?? [];
        page.ids = new Set(tags.flatMap((tag) => [...tag.matchAll(ID)].map((m) => decode(m[2]))));
        for (const m of tags.flatMap((tag) => [...tag.matchAll(ATTR)])) {
          const raw = decode(m[2].trim());
          if (!raw || SKIP.test(raw)) continue;
          let abs;
          try {
            abs = new URL(raw, url);
          } catch {
            continue;
          }
          if (!/^https?:$/.test(abs.protocol)) continue;
          const bare = abs.href.split("#")[0];
          if (abs.hash.length > 1) fragments.push({ target: bare, fragment: decodeURIComponent(abs.hash.slice(1)), from: url });
          if (bare === url) continue;
          addRef(bare, url);
          // a page of the site is crawled; anything else (an image, a file, another site) only checked
          const isPage = abs.origin === origin && !/\.(?:png|jpe?g|webp|avif|gif|svg|ico|css|js|mjs|json|xml|txt|pdf|zip|woff2?|ttf|mp4|webm)$/i.test(abs.pathname);
          if (isPage && !queued.has(bare)) {
            queued.add(bare);
            queue.push(bare);
          }
        }
      }),
    );
  }

  // the referenced URLs that were not crawled as pages: resources, external links, pages past the limit
  const unchecked = [...refs.keys()].filter((u) => !pages.has(u) && (checkExternal || u.startsWith(origin)));
  await pool(unchecked, concurrency, async (u) => {
    let r = await probe(u, { method: "HEAD" });
    if (r.status === 405 || r.status === 403 || r.status === 501 || r.error) r = await probe(u);
    await r.res?.body?.cancel();
    resources.set(u, { status: r.status ?? r.error, location: r.location });
  });

  const statusOf = (u) => pages.get(u)?.status ?? resources.get(u)?.status;
  const from = (u) => [...(refs.get(u) ?? [])].slice(0, 3).map((p) => p.replace(origin, ""));

  const broken = [...refs.keys()]
    .filter((u) => {
      const s = statusOf(u);
      return s !== undefined && (typeof s !== "number" || s >= 400);
    })
    .map((u) => ({ url: u.replace(origin, ""), status: statusOf(u), from: from(u), refs: refs.get(u).size }));

  const seenFragments = new Set();
  const missingAnchors = [];
  for (const f of fragments) {
    const key = `${f.target}#${f.fragment}`;
    if (seenFragments.has(key)) continue;
    seenFragments.add(key);
    const page = pages.get(f.target);
    if (page?.ids && !page.ids.has(f.fragment)) missingAnchors.push({ url: key.replace(origin, ""), from: f.from.replace(origin, "") });
  }

  const redirects = [...pages.entries()]
    .filter(([, p]) => p.location)
    .map(([u, p]) => ({ url: u.replace(origin, ""), to: p.location.replace(origin, ""), from: from(u) }));

  return {
    origin,
    pagesCrawled: [...pages.values()].filter((p) => p.ids).length,
    urlsChecked: pages.size + resources.size,
    pageLimitReached: pages.size >= maxPages && queue.length > 0,
    externalChecked: checkExternal,
    broken,
    missingAnchors,
    internalRedirects: redirects,
  };
}
