import { useEffect, useRef, useState } from "react";
import { cpp } from "@codemirror/lang-cpp";
import { EditorState } from "@codemirror/state";
import { EditorView, lineNumbers } from "@codemirror/view";
import { defaultKeymap, history, historyKeymap } from "@codemirror/commands";
import { syntaxHighlighting, defaultHighlightStyle, bracketMatching } from "@codemirror/language";
import { keymap } from "@codemirror/view";
import { Button } from "../components/ui";
import { runCpp, type RunResult } from "./runner";

const theme = EditorView.theme({
  "&": { background: "#fff", fontSize: "14px" },
  ".cm-scroller": { fontFamily: "\"IBM Plex Mono\", ui-monospace, monospace", minHeight: "220px" },
  ".cm-content": { padding: "8px 0" },
  ".cm-gutters": { background: "#f3efe6", color: "#8c6a2f", borderRight: "1px solid #e3d9c6" },
});

export function CppIde({
  code,
  onChange,
  initialStdin = "",
}: {
  code: string;
  onChange: (value: string) => void;
  initialStdin?: string;
}) {
  const host = useRef<HTMLDivElement>(null);
  const view = useRef<EditorView | null>(null);
  const [stdin, setStdin] = useState(initialStdin);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<RunResult | null>(null);

  useEffect(() => {
    if (!host.current || view.current) return;
    const editor = new EditorView({
      parent: host.current,
      state: EditorState.create({
        doc: code,
        extensions: [
          lineNumbers(),
          history(),
          bracketMatching(),
          syntaxHighlighting(defaultHighlightStyle, { fallback: true }),
          cpp(),
          keymap.of([...defaultKeymap, ...historyKeymap]),
          theme,
          EditorView.updateListener.of((update) => {
            if (update.docChanged) onChange(update.state.doc.toString());
          }),
        ],
      }),
    });
    view.current = editor;
    return () => {
      editor.destroy();
      view.current = null;
    };
    // The editor owns the document after mount. Reset by changing `resetKey` via remount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function run() {
    setRunning(true);
    setResult(null);
    const source = view.current ? view.current.state.doc.toString() : code;
    const next = await runCpp(source, stdin.endsWith("\n") ? stdin : `${stdin}\n`);
    setResult(next);
    setRunning(false);
  }

  return (
    <div className="overflow-hidden rounded-lg border border-line bg-white">
      <div ref={host} className="border-b border-line" />
      <div className="grid gap-3 p-3 md:grid-cols-[1fr_1fr]">
        <label className="block text-sm">
          <span className="font-semibold">stdin</span>
          <textarea value={stdin} onChange={(event) => setStdin(event.target.value)} className="mt-1 h-24 w-full rounded-md border border-line p-2 font-mono text-sm" spellCheck={false} />
        </label>
        <div className="text-sm">
          <div className="flex items-center justify-between gap-2">
            <span className="font-semibold">output</span>
            <Button type="button" onClick={run} disabled={running}>{running ? "Running…" : "Run"}</Button>
          </div>
          <pre className="mt-1 h-24 overflow-auto whitespace-pre-wrap rounded-md border border-line bg-[#f3efe6] p-2 font-mono text-sm">
            {running ? "Loading the compiler on first run, then compiling." : result ? `${result.stdout}${result.stderr ? `\n${result.stderr}` : ""}` : "Run to compile and execute in this browser."}
          </pre>
        </div>
      </div>
    </div>
  );
}
