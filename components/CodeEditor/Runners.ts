/* ------------------------------------------------------------------
   runners.ts  -  runs learner code safely inside the browser

   - JavaScript: runs in a Web Worker (no access to your page, cookies or storage)
   - Python:     runs with Pyodide (Python compiled to WebAssembly) in a Web Worker
                 The first run downloads the Python runtime (a few MB, then cached).

   Both have a time limit: if the code runs too long (for example an infinite
   loop), the worker is stopped and the learner sees a clear message, while
   your page keeps working.

   Other languages (C++, Java ...) cannot run in the browser. For those, pass
   a `runner` prop to <CodeEditor> that calls your own server or an online
   judge service.
------------------------------------------------------------------- */

export interface RunResult {
    stdout: string;
    stderr: string;
    error: string | null;
    timeMs: number;
    timedOut?: boolean;
}

export type RunnerStatus = "idle" | "loading" | "ready";

export interface RunOptions {
    timeoutMs?: number;
    onStatus?: (status: RunnerStatus) => void;
}

const PYODIDE_URL = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js";

/* ------------------------------ worker sources ------------------------------ */
const JS_WORKER = String.raw`
function fmt(v) {
  if (typeof v === "string") return v;
  if (typeof v === "undefined") return "undefined";
  if (typeof v === "function") return "[Function " + (v.name || "anonymous") + "]";
  if (typeof v === "bigint") return v + "n";
  if (v instanceof Error) return v.stack ? String(v.stack) : String(v);
  try {
    var replacer = function (k, x) { return typeof x === "bigint" ? x + "n" : x; };
    var compact = JSON.stringify(v, replacer);
    if (compact === undefined) return String(v);
    return compact.length <= 80 ? compact : JSON.stringify(v, replacer, 2);
  } catch (e) {
    return String(v);
  }
}

self.onmessage = async function (e) {
  var out = [];
  var err = [];
  var lines = String(e.data.stdin || "").split("\n");
  var line = function () { out.push(Array.prototype.map.call(arguments, fmt).join(" ")); };
  var errLine = function () { err.push(Array.prototype.map.call(arguments, fmt).join(" ")); };
  var fake = { log: line, info: line, debug: line, warn: errLine, error: errLine };
  var input = function () { return lines.length ? lines.shift() : ""; };
  var error = null;
  try {
    var AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
    await new AsyncFunction("console", "input", e.data.code)(fake, input);
  } catch (ex) {
    var msg = (ex && ex.name ? ex.name : "Error") + ": " + (ex && ex.message ? ex.message : String(ex));
    var m = ex && ex.stack ? /<anonymous>:(\d+):(\d+)/.exec(String(ex.stack)) : null;
    if (m) msg += " (line " + Math.max(1, Number(m[1]) - 2) + ")";
    error = msg;
  }
  self.postMessage({ stdout: out.join("\n"), stderr: err.join("\n"), error: error });
};
`;

const PY_WORKER = String.raw`
var pyodide = null;
var loading = null;

var SETUP = [
  "import sys, io, traceback, linecache",
  "",
  "def __oc_run(src, stdin_text):",
  "    out, err = io.StringIO(), io.StringIO()",
  "    old = (sys.stdin, sys.stdout, sys.stderr)",
  "    sys.stdin, sys.stdout, sys.stderr = io.StringIO(stdin_text), out, err",
  "    error = None",
  "    try:",
  "        linecache.cache['main.py'] = (len(src), None, src.splitlines(True), 'main.py')",
  "        exec(compile(src, 'main.py', 'exec'), {'__name__': '__main__'})",
  "    except SystemExit:",
  "        pass",
  "    except BaseException:",
  "        et, ev, tb = sys.exc_info()",
  "        error = ''.join(traceback.format_exception(et, ev, tb.tb_next if tb else None))",
  "    finally:",
  "        sys.stdin, sys.stdout, sys.stderr = old",
  "    return [out.getvalue(), err.getvalue(), error]"
].join("\n");

async function init() {
  importScripts("${PYODIDE_URL}");
  pyodide = await loadPyodide();
  await pyodide.runPythonAsync(SETUP);
}

self.onmessage = async function (e) {
  var d = e.data;
  try {
    if (!loading) loading = init();
    await loading;
    if (d.type === "init") {
      self.postMessage({ id: d.id, type: "ready" });
      return;
    }
    var fn = pyodide.globals.get("__oc_run");
    var res = fn(d.code, d.stdin || "");
    var arr = res.toJs();
    res.destroy();
    fn.destroy();
    self.postMessage({ id: d.id, type: "result", stdout: arr[0], stderr: arr[1], error: arr[2] });
  } catch (ex) {
    var message = ex && ex.message ? ex.message : String(ex);
    if (!pyodide) {
      loading = null;
      message = "Could not load the Python runtime (" + message + "). Check your internet connection and try again.";
    }
    self.postMessage({ id: d.id, type: "result", stdout: "", stderr: "", error: message });
  }
};
`.replace("${PYODIDE_URL}", PYODIDE_URL);

/* ------------------------------ helpers ------------------------------ */
function createWorker(source: string): Worker {
    const blob = new Blob([source], { type: "text/javascript" });
    return new Worker(URL.createObjectURL(blob));
}

export function normalizeLanguage(language: string): string {
    const l = language.toLowerCase();
    if (l === "js") return "javascript";
    if (l === "py") return "python";
    if (l === "c++") return "cpp";
    return l;
}

export function canRun(language: string): boolean {
    const l = normalizeLanguage(language);
    return l === "javascript" || l === "python";
}

const timeoutResult = (ms: number): RunResult => ({
    stdout: "",
    stderr: "",
    error: `Time limit exceeded (${ms / 1000}s). Check your code for an infinite loop.`,
    timeMs: ms,
    timedOut: true,
});

const failResult = (message: string): RunResult => ({
    stdout: "",
    stderr: "",
    error: message,
    timeMs: 0,
});

/* ------------------------------ JavaScript ------------------------------ */
function runJavaScript(code: string, stdin: string, timeoutMs: number): Promise<RunResult> {
    return new Promise((resolve) => {
        let worker: Worker;
        try {
            worker = createWorker(JS_WORKER);
        } catch {
            resolve(failResult("Your browser could not start the code runner."));
            return;
        }
        const started = performance.now();
        const timer = window.setTimeout(() => {
            worker.terminate();
            resolve(timeoutResult(timeoutMs));
        }, timeoutMs);

        worker.onmessage = (event: MessageEvent) => {
            window.clearTimeout(timer);
            worker.terminate();
            resolve({
                stdout: event.data.stdout ?? "",
                stderr: event.data.stderr ?? "",
                error: event.data.error ?? null,
                timeMs: Math.round(performance.now() - started),
            });
        };
        worker.onerror = (event) => {
            window.clearTimeout(timer);
            worker.terminate();
            resolve(failResult(event.message || "Unknown error"));
        };
        worker.postMessage({ code, stdin });
    });
}

/* ------------------------------ Python ------------------------------ */
let pyWorker: Worker | null = null;
let pyReady: Promise<void> | null = null;
let nextId = 1;

function killPython() {
    pyWorker?.terminate();
    pyWorker = null;
    pyReady = null;
}

function ensurePython(onStatus?: (status: RunnerStatus) => void): Promise<void> {
    if (pyReady) return pyReady;

    const worker = createWorker(PY_WORKER);
    pyWorker = worker;
    onStatus?.("loading");

    pyReady = new Promise<void>((resolve, reject) => {
        const id = nextId++;
        const handler = (event: MessageEvent) => {
            if (event.data?.id !== id) return;
            worker.removeEventListener("message", handler);
            if (event.data.type === "ready") resolve();
            else reject(new Error(event.data.error || "Python failed to start."));
        };
        worker.addEventListener("message", handler);
        worker.addEventListener("error", (event) =>
            reject(new Error(event.message || "Python worker error."))
        );
        worker.postMessage({ id, type: "init" });
    });

    pyReady.catch(() => killPython());
    return pyReady;
}

/** starts downloading Python in the background (called when the learner clicks into the editor) */
export function warmUp(language: string) {
    if (normalizeLanguage(language) === "python" && typeof window !== "undefined") {
        ensurePython().catch(() => {});
    }
}

async function runPython(
    code: string,
    stdin: string,
    timeoutMs: number,
    onStatus?: (status: RunnerStatus) => void
): Promise<RunResult> {
    try {
        await ensurePython(onStatus);
    } catch (error) {
        return failResult(error instanceof Error ? error.message : String(error));
    }
    onStatus?.("ready");

    const worker = pyWorker;
    if (!worker) return failResult("The Python runtime stopped. Please run again.");

    return new Promise((resolve) => {
        const id = nextId++;
        const started = performance.now();

        const handler = (event: MessageEvent) => {
            if (event.data?.id !== id) return;
            window.clearTimeout(timer);
            worker.removeEventListener("message", handler);
            resolve({
                stdout: event.data.stdout ?? "",
                stderr: event.data.stderr ?? "",
                error: event.data.error ?? null,
                timeMs: Math.round(performance.now() - started),
            });
        };

        const timer = window.setTimeout(() => {
            worker.removeEventListener("message", handler);
            killPython(); // the next run starts a fresh worker
            resolve(timeoutResult(timeoutMs));
        }, timeoutMs);

        worker.addEventListener("message", handler);
        worker.postMessage({ id, type: "run", code, stdin });
    });
}

/* ------------------------------ public ------------------------------ */
export async function runCode(
    language: string,
    code: string,
    stdin: string,
    options: RunOptions = {}
): Promise<RunResult> {
    const lang = normalizeLanguage(language);
    const timeout = options.timeoutMs ?? 5000;

    if (lang === "javascript") return runJavaScript(code, stdin, timeout);
    if (lang === "python") return runPython(code, stdin, timeout, options.onStatus);
    return failResult(`Running ${language} in the browser is not supported yet.`);
}