import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Catalog, Doc, PageText } from "../types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function contentUrl(file: string) {
  const base = import.meta.env.BASE_URL;
  const encoded = file
    .split("/")
    .map((part) => encodeURIComponent(part))
    .join("/");
  return `${base}content/${encoded}`;
}

export function docHref(id: string, page?: number, anchor?: string, q?: string) {
  const params = new URLSearchParams();
  if (page && page > 0) params.set("page", String(page));
  if (anchor) params.set("section", anchor);
  if (q) params.set("q", q);
  const search = params.toString();
  return `/doc/${id}${search ? `?${search}` : ""}`;
}

export function openDoc(doc: Doc, page: PageText, q?: string) {
  if (doc.file.endsWith(".pdf")) return docHref(doc.id, page.n, undefined, q);
  return docHref(doc.id, page.n, page.anchor || undefined, q);
}

export function slug(text: string) {
  return (
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 80) || "section"
  );
}

export function snippet(text: string, term: string, radius = 90) {
  const flat = text.replace(/\s+/g, " ").trim();
  const at = flat.toLowerCase().indexOf(term.toLowerCase());
  if (at < 0) return flat.slice(0, 180);
  const start = Math.max(0, at - radius);
  const end = Math.min(flat.length, at + term.length + radius);
  return `${start > 0 ? "…" : ""}${flat.slice(start, end)}${end < flat.length ? "…" : ""}`;
}

export type Hit = {
  doc: Doc;
  page: number;
  anchor: string;
  snippet: string;
  score: number;
};

export function searchCatalog(catalog: Catalog, query: string): Hit[] {
  const terms = query
    .toLowerCase()
    .split(/\s+/)
    .filter((term) => term.length > 1);
  if (!terms.length) return [];
  const hits: Hit[] = [];
  for (const doc of catalog.docs) {
    if (!doc.searchable) continue;
    for (const page of doc.pages) {
      const hay = page.text.toLowerCase();
      if (!terms.every((term) => hay.includes(term))) continue;
      let score = 0;
      for (const term of terms) {
        const at = hay.indexOf(term);
        score += at < 0 ? 0 : Math.max(1, 50 - Math.floor(at / 100));
        if (doc.kind === "slide" || doc.kind === "exam") score += 2;
      }
      hits.push({
        doc,
        page: page.n,
        anchor: page.anchor,
        snippet: snippet(page.text, terms[0]),
        score,
      });
    }
  }
  hits.sort((a, b) => b.score - a.score || a.doc.title.localeCompare(b.doc.title));
  return hits.slice(0, 50);
}

export function daysUntilFinal() {
  const target = new Date("2026-12-12T19:00:00Z");
  const diff = target.getTime() - Date.now();
  if (diff <= 0) return "The 11:00 a.m. start has passed.";
  const days = Math.floor(diff / 86_400_000);
  const hours = Math.floor((diff % 86_400_000) / 3_600_000);
  if (days <= 0) return `${hours} hour${hours === 1 ? "" : "s"} until 11:00 a.m.`;
  return `${days} day${days === 1 ? "" : "s"}, ${hours} hour${hours === 1 ? "" : "s"}`;
}

export function kindLabel(kind: string) {
  const labels: Record<string, string> = {
    slide: "Slides",
    exam: "Exam",
    guide: "Homework guide",
    lab: "Lab guide",
    code: "Code",
    page: "Course page",
    note: "Your notes",
    html: "Original HTML",
    syllabus: "Syllabus",
    csv: "Spreadsheet",
  };
  return labels[kind] || kind;
}
