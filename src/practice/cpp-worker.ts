import clangUrl from "browsercc/dist/clang.wasm?url";
import lldUrl from "browsercc/dist/lld.wasm?url";
import sysrootUrl from "browsercc/dist/sysroot.tar?url";
import { Clang, LLD, setUpSysroot } from "browsercc";
import { WASI, File, OpenFile, ConsoleStdout, PreopenDirectory, WASIProcExit } from "@bjorn3/browser_wasi_shim";

function asset(url: string) {
  return new URL(url, import.meta.url).href;
}

type Request = { id: number; source: string; stdins: string[] };
type One = { ok: boolean; stdout: string; stderr: string; exitCode: number | null };

const FLAGS = ["-std=c++20", "-fno-exceptions", "-O0"];

async function driverArgs(locateFile: (path: string) => string, source: string) {
  let stderr = "";
  const clang = await Clang({ thisProgram: "clang++", printErr: (data: string) => { stderr += `${data}\n`; }, locateFile });
  clang.FS.writeFile("main.cpp", source);
  clang.FS.mkdirTree("/lib/wasm32-wasi");
  clang.FS.mkdirTree("/include/c++/v1");
  clang.FS.writeFile("/lib/wasm32-wasi/crt1-command.o", new Uint8Array(0));
  clang.FS.writeFile("/lib/wasm32-wasi/crt1-reactor.o", new Uint8Array(0));
  const ret = clang.callMain(["main.cpp", ...FLAGS, "-###"]);
  if (ret !== 0) throw new Error(stderr || "Clang could not plan the build.");
  const lines = stderr.split("\n");
  const getArgs = (key: string) => {
    const line = lines.find((item) => item.includes(key)) ?? "";
    const args = (line.match(/"([^"]*)"/g) || []).map((part) => part.slice(1, -1)).slice(1);
    const outputAt = args.findIndex((arg) => arg === "-o");
    return { args, outputFileName: args[outputAt + 1] };
  };
  const cc1 = getArgs("-cc1");
  const link = getArgs("wasm-ld");
  return { compilerArgs: cc1.args, compilerArtifact: cc1.outputFileName, linkerArgs: link.args, linerArtifact: link.outputFileName };
}

async function compileCpp(source: string) {
  let stderr = "";
  const note = (data: string) => {
    stderr += `${data}\n`;
  };
  const clangLocate = (path: string) => (path.endsWith(".wasm") ? asset(clangUrl) : path);
  const lldLocate = (path: string) => (path.endsWith(".wasm") ? asset(lldUrl) : path);
  const clangPromise = Clang({ thisProgram: "clang++", printErr: note, locateFile: clangLocate });
  const lldPromise = LLD({ thisProgram: "wasm-ld", printErr: note, locateFile: lldLocate });
  const sysroot = await (await fetch(asset(sysrootUrl))).arrayBuffer();
  const invocation = await driverArgs(clangLocate, source);
  const clang = await clangPromise;
  clang.FS.writeFile("main.cpp", source);
  setUpSysroot(clang, sysroot);
  let exitCode = clang.callMain(invocation.compilerArgs);
  if (exitCode !== 0) return { stderr, module: null as WebAssembly.Module | null };
  const binary = clang.FS.readFile(invocation.compilerArtifact, { encoding: "binary" });
  const lld = await lldPromise;
  lld.FS.writeFile(invocation.compilerArtifact, binary);
  setUpSysroot(lld, sysroot);
  exitCode = lld.callMain(invocation.linkerArgs);
  if (exitCode !== 0) return { stderr, module: null as WebAssembly.Module | null };
  const output = lld.FS.readFile(invocation.linerArtifact, { encoding: "binary" });
  return { stderr, module: await WebAssembly.compile(output) };
}

let cachedSource = "";
let cachedModule: WebAssembly.Module | null = null;
let cachedStderr = "";

function execute(module: WebAssembly.Module, stdin: string): One {
  let stdout = "";
  let stderr = "";
  const fds = [
    new OpenFile(new File(new TextEncoder().encode(stdin))),
    new ConsoleStdout((data: Uint8Array) => {
      stdout += new TextDecoder().decode(data);
    }),
    new ConsoleStdout((data: Uint8Array) => {
      stderr += new TextDecoder().decode(data);
    }),
    new PreopenDirectory("/", new Map()),
  ];
  const wasi = new WASI(["main"], [], fds);
  let exitCode = 0;
  try {
    const instance = new WebAssembly.Instance(module, { wasi_snapshot_preview1: wasi.wasiImport });
    exitCode = wasi.start(instance as WebAssembly.Instance & { exports: { memory: WebAssembly.Memory; _start: () => void } });
  } catch (error) {
    if (error instanceof WASIProcExit) exitCode = error.code;
    else stderr += error instanceof Error ? error.message : String(error);
  }
  return { ok: exitCode === 0 && stderr.trim() === "", stdout, stderr, exitCode };
}

self.onmessage = async (event: MessageEvent<Request>) => {
  const { id, source, stdins } = event.data;
  try {
    if (source !== cachedSource || !cachedModule) {
      cachedSource = source;
      cachedStderr = "";
      const compiled = await compileCpp(source);
      cachedStderr = compiled.stderr;
      cachedModule = compiled.module;
    }
    if (!cachedModule) {
      const failed: One = { ok: false, stdout: "", stderr: cachedStderr || "The program did not compile.", exitCode: null };
      self.postMessage({ id, ...failed, batch: stdins.map(() => failed) });
      return;
    }
    const batch = stdins.map((stdin) => execute(cachedModule as WebAssembly.Module, stdin));
    self.postMessage({ id, ...batch[0], batch });
  } catch (error) {
    const failed: One = {
      ok: false,
      stdout: "",
      stderr: error instanceof Error ? error.message : String(error),
      exitCode: null,
    };
    self.postMessage({ id, ...failed, batch: stdins.map(() => failed) });
  }
};
