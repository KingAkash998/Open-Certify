"use client";

import Editor from "@monaco-editor/react";
import type {Monaco, OnMount} from "@monaco-editor/react";
import {useCallback, useEffect, useId, useRef, useState} from "react";
import type {CSSProperties, ReactNode} from "react";
import {registerThemes} from "./MonacoTheme";
import {canRun, normalizeLanguage, runCode, warmUp} from "./Runners";
import type {RunResult, RunnerStatus} from "./Runners";
import {useSiteTheme} from "./UseSiteTheme";
import styles from "./Editor.module.css";

/* ------------------------------------------------------------------
   CodeEditor.tsx  -  a Monaco code editor for practice questions and labs

   Features
   - Themes that follow your site (light / dark / midnight)
   - Run button (Ctrl/Cmd + Enter) for Python and JavaScript, right in the browser
   - Optional test cases: the "Check" button compares the program's output
   - Optional input (stdin) for programs that read input
   - Auto saves the learner's code in their browser, with a Reset button
   - Copy, font size, fullscreen, status bar

   Basic use:
     <CodeEditor
       language="python"
       starterCode={"print('Hello')\n"}
       storageKey="python/core-python/variables-1"
       tests={[{ name: "prints Hello", expected: "Hello" }]}
       onPassed={() => markComplete(key)}
     />
------------------------------------------------------------------- */

export interface TestCase {
    name?: string;
    stdin?: string; // text given to the program as input
    expected: string; // the exact output the program must print
    hidden?: boolean; // hide the input and expected output from the learner
}

export type CustomRunner = (code: string, stdin: string) => Promise<RunResult>;

export interface CodeEditorProps {
    language?: string; // "python" | "javascript" | "typescript" | "cpp" | "c" | "java" ...
    starterCode?: string;
    storageKey?: string; // unique id per exercise; turns on autosave
    fileName?: string; // shown on the tab; defaults to main.py, main.js ...
    tests?: TestCase[];
    height?: number | string; // editor height (default 380)
    readOnly?: boolean;
    timeoutMs?: number; // time limit for each run (default 5000)
    runner?: CustomRunner; // use your own server/judge for other languages
    onPassed?: () => void; // called when every test passes
    onChange?: (code: string) => void;
}

interface TestResult {
    name: string;
    status: "pending" | "running" | "pass" | "fail" | "error" | "skipped";
    stdin?: string;
    expected: string;
    got?: string;
    error?: string | null;
    hidden?: boolean;
    timeMs?: number;
}

type Tab = "output" | "input" | "tests";
type CodeEditorInstance = Parameters<OnMount>[0];

const LANGS: Record<string, { label: string; file: string; tab: number; color: string }> = {
    python: {label: "Python", file: "main.py", tab: 4, color: "#3b82f6"},
    javascript: {label: "JavaScript", file: "main.js", tab: 2, color: "#f7c948"},
    typescript: {label: "TypeScript", file: "main.ts", tab: 2, color: "#3b82f6"},
    cpp: {label: "C++", file: "main.cpp", tab: 4, color: "#a855f7"},
    c: {label: "C", file: "main.c", tab: 4, color: "#64748b"},
    java: {label: "Java", file: "Main.java", tab: 4, color: "#f97316"},
    rust: {label: "Rust", file: "main.rs", tab: 4, color: "#f97316"},
    go: {label: "Go", file: "main.go", tab: 4, color: "#06b6d4"},
};

const FONT_KEY = "oc-editor-font";
const DRAFT_PREFIX = "oc-code-v1:";

/* ignores line endings and spaces at the end of lines when comparing output */
const normalize = (text: string) =>
    text
        .replace(/\r\n/g, "\n")
        .split("\n")
        .map((line) => line.replace(/\s+$/, ""))
        .join("\n")
        .trim();

/* ------------------------------ icons ------------------------------ */
const ICONS = {
    play: <path className={styles.solid} d="M7 4.5v15l12-7.5-12-7.5Z"/>,
    shield: (
        <>
            <path d="M12 3 5 6v5c0 5 3.2 8.4 7 10 3.8-1.6 7-5 7-10V6l-7-3Z"/>
            <path d="m9 12 2 2 4-4"/>
        </>
    ),
    reset: (
        <>
            <path d="M3 12a9 9 0 1 0 3-6.7"/>
            <path d="M3 4v5h5"/>
        </>
    ),
    copy: (
        <>
            <rect x="9" y="9" width="11" height="11" rx="2"/>
            <path d="M5 15V6a2 2 0 0 1 2-2h9"/>
        </>
    ),
    check: <path d="m5 12.5 4.5 4.5L19 7.5"/>,
    maximize: <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>,
    minimize: <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>,
    minus: <path d="M6 12h12"/>,
    plus: <path d="M12 6v12M6 12h12"/>,
    chevron: <path d="m6 9 6 6 6-6"/>,
    terminal: (
        <>
            <path d="m4 17 6-6-6-6"/>
            <path d="M12 19h8"/>
        </>
    ),
    x: <path d="M6 6l12 12M18 6 6 18"/>,
    alert: (
        <>
            <path d="M12 8v5"/>
            <path d="M12 16.5h.01"/>
        </>
    ),
    dash: <path d="M7 12h10"/>,
} as const;

function Icon({name}: { name: keyof typeof ICONS }) {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            {ICONS[name]}
        </svg>
    );
}

/* ------------------------------ component ------------------------------ */
export default function CodeEditor({
                                       language = "python",
                                       starterCode = "",
                                       storageKey,
                                       fileName,
                                       tests,
                                       height = 380,
                                       readOnly = false,
                                       timeoutMs = 5000,
                                       runner,
                                       onPassed,
                                       onChange,
                                   }: CodeEditorProps) {
    const lang = normalizeLanguage(language);
    const meta = LANGS[lang] ?? {label: language, file: `main.${language}`, tab: 4, color: "#64748b"};
    const tabName = fileName ?? meta.file;
    const supported = !!runner || canRun(lang);
    const hasTests = !!tests && tests.length > 0;

    const uid = useId().replace(/:/g, "");
    const siteTheme = useSiteTheme();

    const [code, setCode] = useState(starterCode);
    const [hydrated, setHydrated] = useState(false);
    const [saveState, setSaveState] = useState<"idle" | "saving" | "saved">("idle");
    const [fontSize, setFontSize] = useState(14);
    const [fullscreen, setFullscreen] = useState(false);
    const [narrow, setNarrow] = useState(false);
    const [copied, setCopied] = useState(false);

    const [panelOpen, setPanelOpen] = useState(false);
    const [tab, setTab] = useState<Tab>("output");
    const [stdin, setStdin] = useState("");
    const [busy, setBusy] = useState<null | "run" | "check">(null);
    const [runtime, setRuntime] = useState<RunnerStatus>("idle");
    const [result, setResult] = useState<RunResult | null>(null);
    const [testResults, setTestResults] = useState<TestResult[] | null>(null);
    const [cursor, setCursor] = useState({line: 1, col: 1});

    const editorRef = useRef<CodeEditorInstance | null>(null);
    const busyRef = useRef(false);
    const runRef = useRef<() => void>(() => {
    });
    const checkRef = useRef<() => void>(() => {
    });
    const onPassedRef = useRef(onPassed);
    const draftKey = storageKey ? `${DRAFT_PREFIX}${storageKey}` : null;

    useEffect(() => {
        onPassedRef.current = onPassed;
    }, [onPassed]);

    /* load the saved draft and font size (browser only) */
    useEffect(() => {
        if (draftKey) {
            try {
                const saved = localStorage.getItem(draftKey);
                if (saved !== null) setCode(saved);
            } catch {
                /* storage can be blocked */
            }
        }
        try {
            const size = Number(localStorage.getItem(FONT_KEY));
            if (size >= 11 && size <= 22) setFontSize(size);
        } catch {
            /* ignore */
        }
        setHydrated(true);
    }, [draftKey]);

    /* autosave a moment after the learner stops typing */
    useEffect(() => {
        if (!hydrated || !draftKey) return;
        setSaveState("saving");
        const id = window.setTimeout(() => {
            try {
                if (code === starterCode) localStorage.removeItem(draftKey);
                else localStorage.setItem(draftKey, code);
            } catch {
                /* ignore */
            }
            setSaveState("saved");
        }, 600);
        return () => window.clearTimeout(id);
    }, [code, hydrated, draftKey, starterCode]);

    /* narrow screens: wrap long lines */
    useEffect(() => {
        const query = window.matchMedia("(max-width: 640px)");
        const update = () => setNarrow(query.matches);
        update();
        query.addEventListener("change", update);
        return () => query.removeEventListener("change", update);
    }, []);

    /* fullscreen: lock page scroll, Escape closes it */
    useEffect(() => {
        if (!fullscreen) return;
        const previous = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        const onKey = (event: KeyboardEvent) => {
            if (event.key === "Escape") setFullscreen(false);
        };
        window.addEventListener("keydown", onKey);
        return () => {
            document.body.style.overflow = previous;
            window.removeEventListener("keydown", onKey);
        };
    }, [fullscreen]);

    const getSource = () => editorRef.current?.getValue() ?? code;

    const execute = useCallback(
        (source: string, input: string): Promise<RunResult> =>
            runner
                ? runner(source, input)
                : runCode(lang, source, input, {timeoutMs, onStatus: setRuntime}),
        [runner, lang, timeoutMs]
    );

    /* ---- Run: just run the code and show what it prints ---- */
    const handleRun = useCallback(async () => {
        if (busyRef.current || !supported) return;
        busyRef.current = true;
        setBusy("run");
        setPanelOpen(true);
        setTab("output");
        setResult(null);
        try {
            setResult(await execute(getSource(), stdin));
        } catch (error) {
            setResult({
                stdout: "",
                stderr: "",
                error: error instanceof Error ? error.message : String(error),
                timeMs: 0,
            });
        } finally {
            busyRef.current = false;
            setBusy(null);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [supported, execute, stdin]);

    /* ---- Check: run every test case and compare the output ---- */
    const handleCheck = useCallback(async () => {
        if (busyRef.current || !supported || !tests || tests.length === 0) return;
        busyRef.current = true;
        setBusy("check");
        setPanelOpen(true);
        setTab("tests");

        const source = getSource();
        const results: TestResult[] = tests.map((t, i) => ({
            name: t.name ?? `Test ${i + 1}`,
            status: "pending",
            stdin: t.stdin,
            expected: t.expected,
            hidden: t.hidden,
        }));
        setTestResults([...results]);

        let stop = false;
        for (let i = 0; i < tests.length; i++) {
            if (stop) {
                results[i] = {...results[i], status: "skipped"};
                continue;
            }
            results[i] = {...results[i], status: "running"};
            setTestResults([...results]);

            let run: RunResult;
            try {
                run = await execute(source, tests[i].stdin ?? "");
            } catch (error) {
                run = {
                    stdout: "",
                    stderr: "",
                    error: error instanceof Error ? error.message : String(error),
                    timeMs: 0,
                };
            }
            const status = run.error
                ? "error"
                : normalize(run.stdout) === normalize(tests[i].expected)
                    ? "pass"
                    : "fail";
            results[i] = {...results[i], status, got: run.stdout, error: run.error, timeMs: run.timeMs};
            if (run.timedOut) stop = true; // do not wait for every test when the code loops forever
            setTestResults([...results]);
        }

        setTestResults([...results]);
        busyRef.current = false;
        setBusy(null);
        if (results.every((r) => r.status === "pass")) onPassedRef.current?.();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [supported, tests, execute]);

    useEffect(() => {
        runRef.current = handleRun;
        checkRef.current = handleCheck;
    }, [handleRun, handleCheck]);

    /* ---- editor setup ---- */
    const handleMount: OnMount = (editor, monaco) => {
        editorRef.current = editor;
        editor.onDidChangeCursorPosition((event) =>
            setCursor({line: event.position.lineNumber, col: event.position.column})
        );
        editor.onDidFocusEditorText(() => warmUp(lang));

        // Ctrl/Cmd + Enter = Run, plus Shift = Check, Ctrl/Cmd + S = save
        editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => runRef.current());
        editor.addCommand(
            monaco.KeyMod.CtrlCmd | monaco.KeyMod.Shift | monaco.KeyCode.Enter,
            () => checkRef.current()
        );
        editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyS, () => setSaveState("saved"));
    };

    const handleBeforeMount = (monaco: Monaco) => registerThemes(monaco);

    const changeFont = (delta: number) => {
        setFontSize((size) => {
            const next = Math.min(22, Math.max(11, size + delta));
            try {
                localStorage.setItem(FONT_KEY, String(next));
            } catch {
                /* ignore */
            }
            return next;
        });
    };

    const copyCode = async () => {
        try {
            await navigator.clipboard.writeText(getSource());
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1600);
        } catch {
            /* clipboard can be blocked */
        }
    };

    const resetCode = () => {
        if (!window.confirm("Reset your code to the starting version? Your changes will be lost.")) return;
        setCode(starterCode);
        editorRef.current?.setValue(starterCode);
        setResult(null);
        setTestResults(null);
        if (draftKey) {
            try {
                localStorage.removeItem(draftKey);
            } catch {
                /* ignore */
            }
        }
    };

    /* ---- numbers for the tests tab ---- */
    const passedCount = testResults?.filter((t) => t.status === "pass").length ?? 0;
    const totalTests = testResults?.length ?? tests?.length ?? 0;
    const allPassed = !!testResults && testResults.length > 0 && passedCount === testResults.length;
    const running = busy !== null;

    const runLabel = busy === "run" ? "Running" : "Run";
    const checkLabel = busy === "check" ? "Checking" : "Check";

    return (
        <div
            className={`${styles.root} ${fullscreen ? styles.full : ""}`}
            style={{["--edH" as string]: typeof height === "number" ? `${height}px` : height} as CSSProperties}
            data-theme-editor={siteTheme}
        >
            {/* ------------------------------ top bar ------------------------------ */}
            <div className={styles.bar}>
        <span className={styles.dots} aria-hidden="true">
          <i/>
          <i/>
          <i/>
        </span>
                <span className={styles.fileTab}>
          <span className={styles.langDot} style={{background: meta.color}} aria-hidden="true"/>
                    {tabName}
        </span>

                <span className={styles.spacer}/>

                <div className={styles.group} role="group" aria-label="Font size">
                    <button
                        type="button"
                        className={styles.iconBtn}
                        onClick={() => changeFont(-1)}
                        disabled={fontSize <= 11}
                        aria-label="Smaller text"
                        title="Smaller text"
                    >
                        <Icon name="minus"/>
                    </button>
                    <span className={styles.fontNum} aria-live="polite">
            {fontSize}
          </span>
                    <button
                        type="button"
                        className={styles.iconBtn}
                        onClick={() => changeFont(1)}
                        disabled={fontSize >= 22}
                        aria-label="Larger text"
                        title="Larger text"
                    >
                        <Icon name="plus"/>
                    </button>
                </div>

                <button
                    type="button"
                    className={styles.iconBtn}
                    onClick={copyCode}
                    aria-label="Copy code"
                    title="Copy code"
                >
                    <Icon name={copied ? "check" : "copy"}/>
                </button>
                {!readOnly && (
                    <button
                        type="button"
                        className={styles.iconBtn}
                        onClick={resetCode}
                        aria-label="Reset code"
                        title="Reset to starter code"
                    >
                        <Icon name="reset"/>
                    </button>
                )}
                <button
                    type="button"
                    className={styles.iconBtn}
                    onClick={() => setFullscreen((f) => !f)}
                    aria-label={fullscreen ? "Exit fullscreen" : "Fullscreen"}
                    title={fullscreen ? "Exit fullscreen (Esc)" : "Fullscreen"}
                >
                    <Icon name={fullscreen ? "minimize" : "maximize"}/>
                </button>

                <button
                    type="button"
                    className={`${styles.btn} ${styles.runBtn}`}
                    onClick={() => handleRun()}
                    disabled={running || !supported}
                    title={supported ? "Run (Ctrl/Cmd + Enter)" : `Running ${meta.label} here is not supported yet`}
                >
                    {busy === "run" ? <span className={styles.spinner} aria-hidden="true"/> : <Icon name="play"/>}
                    <span className={styles.label}>{runLabel}</span>
                </button>
                {hasTests && (
                    <button
                        type="button"
                        className={`${styles.btn} ${styles.checkBtn}`}
                        onClick={() => handleCheck()}
                        disabled={running || !supported}
                        title="Check your answer (Ctrl/Cmd + Shift + Enter)"
                    >
                        {busy === "check" ? <span className={styles.spinner} aria-hidden="true"/> :
                            <Icon name="shield"/>}
                        <span className={styles.label}>{checkLabel}</span>
                    </button>
                )}
            </div>

            {/* ------------------------------ editor ------------------------------ */}
            <div className={styles.editorWrap}>
                <div className={`${styles.runLine} ${running ? styles.runLineOn : ""}`} aria-hidden="true"/>
                <Editor
                    height="100%"
                    path={`inmemory://oc/${uid}/${tabName}`}
                    language={lang}
                    theme={`oc-${siteTheme}`}
                    value={code}
                    loading={<div className={styles.skeleton} aria-busy="true" aria-label="Loading editor"/>}
                    beforeMount={handleBeforeMount}
                    onMount={handleMount}
                    onChange={(value) => {
                        const next = value ?? "";
                        setCode(next);
                        onChange?.(next);
                    }}
                    options={{
                        readOnly,
                        fontFamily:
                            "'JetBrains Mono', 'Fira Code', 'Cascadia Code', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
                        fontSize,
                        lineHeight: Math.round(fontSize * 1.65),
                        fontLigatures: true,
                        tabSize: meta.tab,
                        insertSpaces: true,
                        minimap: {enabled: false},
                        scrollBeyondLastLine: false,
                        smoothScrolling: true,
                        cursorBlinking: "smooth",
                        cursorSmoothCaretAnimation: "on",
                        cursorWidth: 2,
                        renderLineHighlight: "all",
                        roundedSelection: true,
                        padding: {top: 14, bottom: 14},
                        bracketPairColorization: {enabled: true},
                        guides: {indentation: true, bracketPairs: true},
                        automaticLayout: true,
                        wordWrap: narrow ? "on" : "off",
                        lineNumbersMinChars: 3,
                        glyphMargin: false,
                        folding: !narrow,
                        overviewRulerLanes: 0,
                        hideCursorInOverviewRuler: true,
                        overviewRulerBorder: false,
                        scrollbar: {verticalScrollbarSize: 10, horizontalScrollbarSize: 10, useShadows: false},
                        fixedOverflowWidgets: true,
                        contextmenu: true,
                    }}
                />
            </div>

            {/* ------------------------------ status bar ------------------------------ */}
            <div className={styles.status}>
        <span>
          Ln {cursor.line}, Col {cursor.col}
        </span>
                <span className={styles.hideSmall}>Spaces: {meta.tab}</span>
                <span className={styles.spacer}/>
                {runtime === "loading" && <span className={styles.loadingNote}>Loading Python…</span>}
                {draftKey && saveState !== "idle" && (
                    <span className={styles.saveNote}>{saveState === "saving" ? "Saving…" : "Saved"}</span>
                )}
                <span>{meta.label}</span>
            </div>

            {/* ------------------------------ bottom panel ------------------------------ */}
            <div className={styles.panel}>
                <div className={styles.tabs} role="tablist">
                    <TabButton active={panelOpen && tab === "output"} onClick={() => {
                        setTab("output");
                        setPanelOpen(true);
                    }}>
                        Output
                    </TabButton>
                    <TabButton active={panelOpen && tab === "input"} onClick={() => {
                        setTab("input");
                        setPanelOpen(true);
                    }}>
                        Input
                    </TabButton>
                    {hasTests && (
                        <TabButton active={panelOpen && tab === "tests"} onClick={() => {
                            setTab("tests");
                            setPanelOpen(true);
                        }}>
                            Tests
                            {testResults && (
                                <span className={`${styles.count} ${allPassed ? styles.countOk : ""}`}>
                  {passedCount}/{totalTests}
                </span>
                            )}
                        </TabButton>
                    )}
                    <span className={styles.spacer}/>
                    <button
                        type="button"
                        className={`${styles.iconBtn} ${panelOpen ? styles.chevOpen : ""}`}
                        onClick={() => setPanelOpen((open) => !open)}
                        aria-label={panelOpen ? "Hide panel" : "Show panel"}
                        aria-expanded={panelOpen}
                    >
                        <Icon name="chevron"/>
                    </button>
                </div>

                {panelOpen && (
                    <div className={styles.panelBody} role="tabpanel">
                        {/* ---------- output ---------- */}
                        {tab === "output" &&
                            (busy === "run" ? (
                                <p className={styles.note}>
                                    <span className={styles.spinner} aria-hidden="true"/>
                                    {runtime === "loading" ? "Loading Python, the first run takes a little longer…" : "Running…"}
                                </p>
                            ) : result ? (
                                <div aria-live="polite">
                                    {result.stdout && <pre className={styles.out}>{result.stdout}</pre>}
                                    {result.stderr &&
                                        <pre className={`${styles.out} ${styles.outErr}`}>{result.stderr}</pre>}
                                    {result.error &&
                                        <pre className={`${styles.out} ${styles.outErr}`}>{result.error}</pre>}
                                    {!result.stdout && !result.stderr && !result.error && (
                                        <p className={styles.note}>The program finished without printing anything.</p>
                                    )}
                                    <p className={styles.meta}>
                                        {result.error ? "Stopped with an error" : "Finished"} in {result.timeMs} ms
                                    </p>
                                </div>
                            ) : (
                                <div className={styles.empty}>
                                    <svg viewBox="0 0 24 24" aria-hidden="true">
                                        {ICONS.terminal}
                                    </svg>
                                    {supported ? (
                                        <p>
                                            Press <kbd>Run</kbd> or <kbd>Ctrl</kbd> + <kbd>Enter</kbd> to see your
                                            output here.
                                        </p>
                                    ) : (
                                        <p>Running {meta.label} here is not supported yet. You can still write your
                                            code.</p>
                                    )}
                                </div>
                            ))}

                        {/* ---------- input ---------- */}
                        {tab === "input" && (
                            <label className={styles.stdinLabel}>
                                <span>Input for your program (read with input() or stdin)</span>
                                <textarea
                                    className={styles.stdin}
                                    value={stdin}
                                    onChange={(event) => setStdin(event.target.value)}
                                    placeholder={"One value per line, for example:\n3\n4"}
                                    spellCheck={false}
                                />
                            </label>
                        )}

                        {/* ---------- tests ---------- */}
                        {tab === "tests" &&
                            (testResults ? (
                                <div aria-live="polite">
                                    <div className={styles.summary}>
                    <span>
                      {passedCount} of {totalTests} tests passed
                    </span>
                                        <span className={styles.meter}>
                      <span
                          className={`${styles.meterFill} ${allPassed ? styles.meterOk : ""}`}
                          style={{width: `${totalTests ? (passedCount / totalTests) * 100 : 0}%`}}
                      />
                    </span>
                                    </div>

                                    {allPassed && (
                                        <div className={styles.pass} role="status">
                                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                                <circle cx="12" cy="12" r="10"/>
                                                <path className={styles.passTick} pathLength={1}
                                                      d="m7.5 12.5 3 3 6-6.5"/>
                                            </svg>
                                            <div>
                                                <strong>All tests passed!</strong>
                                                <span>Great work, your solution is correct.</span>
                                            </div>
                                        </div>
                                    )}

                                    <ol className={styles.tests}>
                                        {testResults.map((t, i) => (
                                            <li key={i} className={`${styles.test} ${styles[`t_${t.status}`] ?? ""}`}>
                                                <div className={styles.testHead}>
                          <span className={styles.statusIcon} aria-hidden="true">
                            {t.status === "running" || t.status === "pending" ? (
                                <span className={styles.spinner}/>
                            ) : (
                                <svg viewBox="0 0 24 24">
                                    {t.status === "pass" ? (
                                        <path className={styles.tick} pathLength={1} d="m6 12.5 4 4 8-9"/>
                                    ) : t.status === "fail" ? (
                                        ICONS.x
                                    ) : t.status === "error" ? (
                                        ICONS.alert
                                    ) : (
                                        ICONS.dash
                                    )}
                                </svg>
                            )}
                          </span>
                                                    <span className={styles.testName}>{t.name}</span>
                                                    <span className={styles.testState}>
                            {t.status === "pass" && "Passed"}
                                                        {t.status === "fail" && "Wrong output"}
                                                        {t.status === "error" && "Error"}
                                                        {t.status === "skipped" && "Skipped"}
                                                        {t.timeMs !== undefined && t.status !== "skipped" ? ` · ${t.timeMs} ms` : ""}
                          </span>
                                                </div>

                                                {(t.status === "fail" || t.status === "error") && (
                                                    <div className={styles.detail}>
                                                        {t.hidden ? (
                                                            <p className={styles.meta}>This is a hidden test, so the
                                                                details are not shown.</p>
                                                        ) : (
                                                            <>
                                                                {t.stdin && <Block label="Input" text={t.stdin}/>}
                                                                <Block label="Expected" text={t.expected}/>
                                                                {t.status === "fail" && <Block label="Your output"
                                                                                               text={t.got || "(nothing printed)"}
                                                                                               bad/>}
                                                            </>
                                                        )}
                                                        {t.error && <Block label="Error" text={t.error} bad/>}
                                                    </div>
                                                )}
                                            </li>
                                        ))}
                                    </ol>
                                </div>
                            ) : (
                                <div className={styles.empty}>
                                    <svg viewBox="0 0 24 24" aria-hidden="true">
                                        {ICONS.shield}
                                    </svg>
                                    <p>
                                        Press <kbd>Check</kbd> to test your solution against {totalTests}{" "}
                                        {totalTests === 1 ? "test" : "tests"}.
                                    </p>
                                </div>
                            ))}
                    </div>
                )}
            </div>
        </div>
    );
}

/* ------------------------------ small pieces ------------------------------ */
function TabButton({
                       active,
                       onClick,
                       children,
                   }: {
    active: boolean;
    onClick: () => void;
    children: ReactNode;
}) {
    return (
        <button
            type="button"
            role="tab"
            aria-selected={active}
            className={`${styles.tabBtn} ${active ? styles.tabActive : ""}`}
            onClick={onClick}
        >
            {children}
        </button>
    );
}

function Block({label, text, bad}: { label: string; text: string; bad?: boolean }) {
    return (
        <div className={styles.block}>
            <span className={styles.blockLabel}>{label}</span>
            <pre className={`${styles.blockText} ${bad ? styles.outErr : ""}`}>{text}</pre>
        </div>
    );
}