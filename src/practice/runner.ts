export type RunResult = {
  ok: boolean;
  stdout: string;
  stderr: string;
  exitCode: number | null;
};

type WorkerReply = { id: number; batch: RunResult[] };

let worker: Worker | null = null;
let nextId = 1;
const pending = new Map<number, { resolve: (value: RunResult[]) => void; timer: number }>();

function spawn() {
  if (worker) return worker;
  worker = new Worker(new URL("./cpp-worker.ts", import.meta.url), { type: "module" });
  worker.onmessage = (event: MessageEvent<WorkerReply>) => {
    const job = pending.get(event.data.id);
    if (!job) return;
    window.clearTimeout(job.timer);
    pending.delete(event.data.id);
    job.resolve(event.data.batch);
  };
  worker.onerror = () => {
    for (const [id, job] of pending) {
      window.clearTimeout(job.timer);
      pending.delete(id);
      job.resolve([{ ok: false, stdout: "", stderr: "The compiler worker crashed. Run it again.", exitCode: null }]);
    }
    worker = null;
  };
  return worker;
}

export function runCpp(source: string, stdin: string, timeoutMs = 120_000): Promise<RunResult> {
  return runMany(source, [stdin], timeoutMs).then((results) => results[0]);
}

export function runMany(source: string, stdins: string[], timeoutMs = 180_000): Promise<RunResult[]> {
  const id = nextId++;
  const handle = spawn();
  return new Promise((resolve) => {
    const timer = window.setTimeout(() => {
      pending.delete(id);
      handle.terminate();
      worker = null;
      resolve(stdins.map(() => ({
        ok: false,
        stdout: "",
        stderr: "Timed out. The program may be looping, or the compiler is still downloading. Try again.",
        exitCode: null,
      })));
    }, timeoutMs);
    pending.set(id, { timer, resolve });
    handle.postMessage({ id, source, stdins });
  });
}

export function normalizeOutput(text: string) {
  return text.replace(/\r\n/g, "\n").replace(/[ \t]+\n/g, "\n").trimEnd();
}
