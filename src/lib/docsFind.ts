// The docs' "find on this page" (2026-11-09; the desktop's too since 2026-11-10 - the user missed it beside the
// right-hand "On this page"): a part of a word searched in the page's text, not only its headings; the matches
// grouped by the page's sections with snippets, all highlighted in the text, a click (Enter - the first)
// scrolls to one. One logic for the phone's bar (DocsMobileToc.astro) and the desktop's column (DocsToc.astro):
// the results replace the TOC's list while there is a query.
const SNIPPETS_PER_SECTION = 3;
const SNIPPET_CONTEXT = 32;
const BLOCKS = "p, li, td, th, h2, h3, h4, dt, dd, figcaption, blockquote, pre";
const HAS_HIGHLIGHTS = typeof CSS !== "undefined" && "highlights" in CSS;

export interface Hit { range: Range; snippet: [string, string, string] }
export interface Section { id: string; label: string; texts: Text[]; hits: Hit[] }

// the page's text by its sections: before the first heading - the TOC's first entry ("Overview")
const readSections = (root: Element, firstLabel: string): Section[] => {
  const sections: Section[] = [{ id: "_top", label: firstLabel, texts: [], hits: [] }];
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => {
      if (n instanceof Element) {
        // the headings' "Section titled ..." link text, scripts, styles - not the page's text
        if (n.matches(".sl-anchor-link, script, style, template, svg")) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_SKIP;
      }
      return n.nodeValue?.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    },
  });
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const heading = n.parentElement?.closest("h2[id], h3[id]");
    if (heading && root.contains(heading)) {
      const last = sections[sections.length - 1];
      if (last.id !== heading.id) sections.push({ id: heading.id, label: heading.textContent?.trim() ?? "", texts: [], hits: [] });
    }
    sections[sections.length - 1].texts.push(n as Text);
  }
  return sections;
};

const search = (sections: Section[], q: string) => {
  for (const s of sections) {
    s.hits = [];
    for (const t of s.texts) {
      const text = t.nodeValue ?? "";
      const low = text.toLowerCase();
      for (let i = low.indexOf(q); i >= 0; i = low.indexOf(q, i + q.length)) {
        const range = document.createRange();
        range.setStart(t, i);
        range.setEnd(t, i + q.length);
        // the snippet from the whole block (a paragraph, a list item, a cell), not this one text node -
        // a word in bold splits a paragraph into several
        const block = t.parentElement?.closest(BLOCKS) ?? t.parentElement;
        const full = (block?.textContent ?? text).replace(/\s+/g, " ");
        let at = i;
        if (block) {
          const lead = document.createRange();
          lead.setStart(block, 0);
          lead.setEnd(t, i);
          at = lead.toString().replace(/\s+/g, " ").length;
        }
        const end = at + q.length;
        const from = Math.max(0, at - SNIPPET_CONTEXT);
        const to = Math.min(full.length, end + SNIPPET_CONTEXT);
        s.hits.push({
          range,
          snippet: [(from > 0 ? "…" : "") + full.slice(from, at).trimStart(), full.slice(at, end), full.slice(end, to).trimEnd() + (to < full.length ? "…" : "")],
        });
      }
    }
  }
  return sections.filter((s) => s.hits.length > 0);
};


export interface FindParts {
  input: HTMLInputElement;
  // the TOC's list - hidden while there is a query, the results after it
  list: HTMLElement;
  content: Element;
  // the phone: close its dropdown on a jump, open it on results
  onGo?: () => void;
  onShow?: () => void;
}

/** Turns an input beside a TOC list into the page's find box; returns the render (for a reset). */
export const attachFind = ({ input, list, content, onGo, onShow }: FindParts) => {
const results = document.createElement("ul");
results.className = "ne-toc-results";
results.hidden = true;
const none = document.createElement("p");
none.className = "ne-toc-none";
none.textContent = input.dataset.none ?? "";
none.hidden = true;
list.after(results, none);
const firstLabel = list.querySelector("a")?.textContent?.trim() ?? "";
let sections: Section[] | null = null;
let found: Section[] = [];

const highlight = (all: Range[], current?: Range) => {
  if (!HAS_HIGHLIGHTS) return;
  CSS.highlights.set("ne-find", new Highlight(...all));
  if (current) CSS.highlights.set("ne-find-current", new Highlight(current));
  else CSS.highlights.delete("ne-find-current");
};

const go = (hit: Hit) => {
  onGo?.();
  input.blur();
  highlight(found.flatMap((s) => s.hits.map((h) => h.range)), hit.range);
  const el = hit.range.startContainer.parentElement;
  el?.scrollIntoView({ block: "center" });
};

const render = () => {
  const q = input.value.trim().toLowerCase();
  if (!q) {
    found = [];
    results.hidden = true;
    none.hidden = true;
    list.hidden = false;
    highlight([]);
    return;
  }
  // read once, on the first search - the page's text doesn't change
  sections ??= readSections(content, firstLabel);
  found = search(sections, q);
  results.replaceChildren(
    ...found.map((s) => {
      const li = document.createElement("li");
      const head = document.createElement("a");
      head.href = `#${s.id}`;
      head.className = "ne-toc-section";
      head.textContent = `${s.label} (${s.hits.length})`;
      head.addEventListener("click", (e) => { e.preventDefault(); go(s.hits[0]); });
      li.append(head);
      for (const hit of s.hits.slice(0, SNIPPETS_PER_SECTION)) {
        const a = document.createElement("a");
        a.href = `#${s.id}`;
        a.className = "ne-toc-snippet";
        const mark = document.createElement("mark");
        mark.textContent = hit.snippet[1];
        a.append(hit.snippet[0], mark, hit.snippet[2]);
        a.addEventListener("click", (e) => { e.preventDefault(); go(hit); });
        li.append(a);
      }
      return li;
    }),
  );
  list.hidden = true;
  results.hidden = found.length === 0;
  none.hidden = found.length > 0;
  highlight(found.flatMap((s) => s.hits.map((h) => h.range)));
  onShow?.();
};
input.addEventListener("input", render);
input.addEventListener("keydown", (e) => {
  if (e.key !== "Enter") return;
  e.preventDefault();
  if (found[0]) go(found[0].hits[0]);
});
return render;
};
