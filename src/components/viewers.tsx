import { useEffect, useRef, useState, type ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import hljs from "highlight.js/lib/core";
import cpp from "highlight.js/lib/languages/cpp";
import "highlight.js/styles/github.css";
import { getDocument, GlobalWorkerOptions, type PDFDocumentProxy } from "pdfjs-dist";
import workerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { contentUrl, slug } from "../lib/utils";
import { Button, Input } from "./ui";

GlobalWorkerOptions.workerSrc = workerUrl;
hljs.registerLanguage("cpp", cpp);

let pdfToken = 0;

export function PdfView({
  file,
  page,
  onPage,
}: {
  file: string;
  page: number;
  onPage: (page: number, total: number) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [total, setTotal] = useState(0);
  const [scale, setScale] = useState(1.25);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const docRef = useRef<PDFDocumentProxy | null>(null);

  useEffect(() => {
    const token = ++pdfToken;
    let cancelled = false;
    setLoading(true);
    setError("");
    const loadingTask = getDocument(contentUrl(file));
    loadingTask.promise
      .then((pdf) => {
        if (cancelled || token !== pdfToken) {
          pdf.destroy();
          return;
        }
        docRef.current?.destroy();
        docRef.current = pdf;
        setTotal(pdf.numPages);
        const next = Math.min(Math.max(1, page), pdf.numPages);
        if (next !== page) onPage(next, pdf.numPages);
      })
      .catch((reason: unknown) => {
        if (!cancelled) setError(reason instanceof Error ? reason.message : "Could not open this PDF.");
      });
    return () => {
      cancelled = true;
      loadingTask.destroy();
    };
    // Reload the document only when the file changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [file]);

  useEffect(() => {
    const pdf = docRef.current;
    const canvas = canvasRef.current;
    if (!pdf || !canvas || page < 1) return;
    let cancelled = false;
    setLoading(true);
    pdf
      .getPage(Math.min(page, pdf.numPages))
      .then((pdfPage) => {
        if (cancelled) return;
        const viewport = pdfPage.getViewport({ scale });
        const context = canvas.getContext("2d");
        if (!context) return;
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        return pdfPage.render({ canvasContext: context, viewport }).promise;
      })
      .then(() => {
        if (!cancelled) setLoading(false);
      })
      .catch((reason: unknown) => {
        if (!cancelled) setError(reason instanceof Error ? reason.message : "Could not draw this page.");
      });
    return () => {
      cancelled = true;
    };
  }, [file, page, scale, total]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;
      if (event.key === "ArrowRight") onPage(Math.min(total || page, page + 1), total);
      if (event.key === "ArrowLeft") onPage(Math.max(1, page - 1), total);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onPage, page, total]);

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Button type="button" variant="outline" size="icon" aria-label="Previous page" onClick={() => onPage(Math.max(1, page - 1), total)}>
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <form
          className="flex items-center gap-2 text-sm"
          onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            const next = Number(data.get("page"));
            if (Number.isFinite(next)) onPage(Math.min(Math.max(1, next), total || next), total);
          }}
        >
          <label className="text-ink/70" htmlFor="pdf-page">
            Page
          </label>
          <Input id="pdf-page" name="page" key={`${file}-${page}`} defaultValue={String(page)} className="w-16" inputMode="numeric" />
          <span className="text-ink/60">of {total || "…"}</span>
        </form>
        <Button type="button" variant="outline" size="icon" aria-label="Next page" onClick={() => onPage(Math.min(total || page + 1, page + 1), total)}>
          <ChevronRight className="h-4 w-4" />
        </Button>
        <Button type="button" variant="ghost" size="sm" onClick={() => setScale((value) => Math.max(0.8, value - 0.15))}>
          Smaller
        </Button>
        <Button type="button" variant="ghost" size="sm" onClick={() => setScale((value) => Math.min(2.2, value + 0.15))}>
          Larger
        </Button>
        {loading && !error ? <span className="text-sm text-ink/50">Drawing page…</span> : null}
      </div>
      {error ? (
        <p className="rounded-md border border-cardinal/30 bg-cardinal/5 px-3 py-2 text-sm text-cardinal">{error}</p>
      ) : (
        <div className="overflow-auto rounded-md border border-line bg-white">
          <canvas ref={canvasRef} className="mx-auto max-w-full" />
        </div>
      )}
    </div>
  );
}

function childrenText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(childrenText).join("");
  if (node && typeof node === "object" && "props" in node) {
    const props = node.props as { children?: ReactNode };
    return childrenText(props.children);
  }
  return "";
}

export function prepareMarkdown(text: string, kind: string) {
  if (kind !== "guide" && kind !== "lab") return text;
  return text
    .replace(/<!--\s*(?:guide\s+)?page\s+(\d+)\s*-->/g, "\n\n## Guide page $1\n\n")
    .replace(/^Current layout:.*$/gm, "");
}

export function MarkdownView({ text, section }: { text: string; section?: string }) {
  useEffect(() => {
    if (!section) return;
    const node = document.getElementById(section);
    node?.scrollIntoView({ block: "start" });
  }, [section, text]);

  const heading =
    (level: 2 | 3) =>
    ({ children }: { children?: ReactNode }) => {
      const id = slug(childrenText(children));
      const Tag = level === 2 ? "h2" : "h3";
      return (
        <Tag id={id} className={level === 2 ? "mt-8 font-serif text-2xl" : "mt-6 font-serif text-xl"}>
          {children}
        </Tag>
      );
    };

  return (
    <article className="prose-study max-w-3xl">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => <h1 className="font-serif text-3xl leading-tight">{children}</h1>,
          h2: heading(2),
          h3: heading(3),
          a: ({ href, children }) => (
            <a className="text-cardinal underline decoration-cardinal/30" href={href}>
              {children}
            </a>
          ),
          code: ({ className, children }) => {
            const value = String(children).replace(/\n$/, "");
            if (!className) return <code className="rounded bg-ink/[0.06] px-1 py-0.5 font-mono text-[0.92em]">{children}</code>;
            const html = hljs.highlight(value, { language: "cpp" }).value;
            return <code className={className} dangerouslySetInnerHTML={{ __html: html }} />;
          },
          pre: ({ children }) => <pre className="overflow-auto rounded-md border border-line bg-white p-3 text-sm">{children}</pre>,
        }}
      >
        {text}
      </ReactMarkdown>
    </article>
  );
}

export function CodeView({ text, file }: { text: string; file: string }) {
  const html = hljs.highlight(text, { language: "cpp" }).value;
  return (
    <div>
      <p className="mb-2 font-mono text-xs text-ink/50">{file}</p>
      <pre className="overflow-auto rounded-md border border-line bg-white p-4 text-sm leading-relaxed">
        <code dangerouslySetInnerHTML={{ __html: html }} />
      </pre>
    </div>
  );
}
