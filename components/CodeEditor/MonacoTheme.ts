import type { Monaco } from "@monaco-editor/react";

/* ------------------------------------------------------------------
   monacoThemes.ts
   Three editor themes that match your site themes:
     oc-light     -> your Light theme
     oc-dark      -> your Dark theme
     oc-midnight  -> your Midnight theme
   Monaco themes need real hex colors (it cannot read CSS variables),
   so the colors are written here. Change them freely.
------------------------------------------------------------------- */

interface Palette {
    base: "vs" | "vs-dark";
    bg: string;
    fg: string;
    lineHighlight: string;
    selection: string;
    inactiveSelection: string;
    cursor: string;
    lineNumber: string;
    lineNumberActive: string;
    indent: string;
    indentActive: string;
    widgetBg: string;
    widgetBorder: string;
    scrollbar: string;
    token: {
        comment: string;
        keyword: string;
        string: string;
        number: string;
        fn: string;
        type: string;
        variable: string;
        operator: string;
        delimiter: string;
        constant: string;
        tag: string;
    };
    brackets: [string, string, string];
}

const PALETTES: Record<"light" | "dark" | "midnight", Palette> = {
    dark: {
        base: "vs-dark",
        bg: "#0a0f1a",
        fg: "#c9d4f0",
        lineHighlight: "#0f1830",
        selection: "#2b4a9a66",
        inactiveSelection: "#2b4a9a33",
        cursor: "#7aa2ff",
        lineNumber: "#3d4b6b",
        lineNumberActive: "#9db4e8",
        indent: "#18223b",
        indentActive: "#2f3f6b",
        widgetBg: "#0e1526",
        widgetBorder: "#1f2b4a",
        scrollbar: "#3d4b6b55",
        token: {
            comment: "#5c6b8a",
            keyword: "#bb9af7",
            string: "#9ece6a",
            number: "#ff9e64",
            fn: "#7aa2f7",
            type: "#2ac3de",
            variable: "#c0caf5",
            operator: "#89ddff",
            delimiter: "#9aa5ce",
            constant: "#ff9e64",
            tag: "#f7768e",
        },
        brackets: ["#7aa2f7", "#bb9af7", "#2ac3de"],
    },
    midnight: {
        base: "vs-dark",
        bg: "#0c0c12",
        fg: "#d0cfe8",
        lineHighlight: "#14131f",
        selection: "#6d4fd566",
        inactiveSelection: "#6d4fd533",
        cursor: "#b79cff",
        lineNumber: "#45425f",
        lineNumberActive: "#aaa6d6",
        indent: "#1b1a2b",
        indentActive: "#36335a",
        widgetBg: "#12111b",
        widgetBorder: "#26243a",
        scrollbar: "#45425f55",
        token: {
            comment: "#615e85",
            keyword: "#c4a1ff",
            string: "#8bd8a0",
            number: "#ffb26b",
            fn: "#8ab4ff",
            type: "#5fd3e8",
            variable: "#d6d3f5",
            operator: "#a5d8ff",
            delimiter: "#9f9cc4",
            constant: "#ffb26b",
            tag: "#ff7a9c",
        },
        brackets: ["#8ab4ff", "#c4a1ff", "#5fd3e8"],
    },
    light: {
        base: "vs",
        bg: "#ffffff",
        fg: "#1e293b",
        lineHighlight: "#f3f6fd",
        selection: "#bfdbfe99",
        inactiveSelection: "#bfdbfe55",
        cursor: "#2563eb",
        lineNumber: "#a3aec2",
        lineNumberActive: "#475569",
        indent: "#e8edf6",
        indentActive: "#c5d0e4",
        widgetBg: "#ffffff",
        widgetBorder: "#dbe3f0",
        scrollbar: "#94a3b844",
        token: {
            comment: "#94a3b8",
            keyword: "#7c3aed",
            string: "#15803d",
            number: "#c2410c",
            fn: "#1d4ed8",
            type: "#0e7490",
            variable: "#0f172a",
            operator: "#0369a1",
            delimiter: "#64748b",
            constant: "#c2410c",
            tag: "#be123c",
        },
        brackets: ["#1d4ed8", "#7c3aed", "#0e7490"],
    },
};

const hex = (color: string) => color.replace("#", "");

function build(p: Palette) {
    const t = p.token;
    return {
        base: p.base,
        inherit: true,
        rules: [
            { token: "", foreground: hex(p.fg) },
            { token: "comment", foreground: hex(t.comment), fontStyle: "italic" },
            { token: "keyword", foreground: hex(t.keyword) },
            { token: "keyword.json", foreground: hex(t.string) },
            { token: "string", foreground: hex(t.string) },
            { token: "string.escape", foreground: hex(t.operator) },
            { token: "number", foreground: hex(t.number) },
            { token: "constant", foreground: hex(t.constant) },
            { token: "type", foreground: hex(t.type) },
            { token: "type.identifier", foreground: hex(t.type) },
            { token: "identifier", foreground: hex(t.variable) },
            { token: "variable", foreground: hex(t.variable) },
            { token: "variable.predefined", foreground: hex(t.constant) },
            { token: "predefined", foreground: hex(t.fn) },
            { token: "function", foreground: hex(t.fn) },
            { token: "operator", foreground: hex(t.operator) },
            { token: "delimiter", foreground: hex(t.delimiter) },
            { token: "tag", foreground: hex(t.tag) },
            { token: "attribute.name", foreground: hex(t.constant) },
            { token: "attribute.value", foreground: hex(t.string) },
            { token: "regexp", foreground: hex(t.operator) },
            { token: "annotation", foreground: hex(t.fn) },
            { token: "metatag", foreground: hex(t.keyword) },
        ],
        colors: {
            "editor.background": p.bg,
            "editor.foreground": p.fg,
            "editor.lineHighlightBackground": p.lineHighlight,
            "editor.lineHighlightBorder": "#00000000",
            "editor.selectionBackground": p.selection,
            "editor.inactiveSelectionBackground": p.inactiveSelection,
            "editor.selectionHighlightBackground": p.inactiveSelection,
            "editor.wordHighlightBackground": p.inactiveSelection,
            "editorCursor.foreground": p.cursor,
            "editorLineNumber.foreground": p.lineNumber,
            "editorLineNumber.activeForeground": p.lineNumberActive,
            "editorIndentGuide.background1": p.indent,
            "editorIndentGuide.activeBackground1": p.indentActive,
            "editorWhitespace.foreground": p.indent,
            "editorBracketMatch.background": p.inactiveSelection,
            "editorBracketMatch.border": p.cursor,
            "editorBracketHighlight.foreground1": p.brackets[0],
            "editorBracketHighlight.foreground2": p.brackets[1],
            "editorBracketHighlight.foreground3": p.brackets[2],
            "editorGutter.background": p.bg,
            "editorWidget.background": p.widgetBg,
            "editorWidget.border": p.widgetBorder,
            "editorSuggestWidget.background": p.widgetBg,
            "editorSuggestWidget.border": p.widgetBorder,
            "editorSuggestWidget.selectedBackground": p.lineHighlight,
            "editorSuggestWidget.highlightForeground": p.cursor,
            "editorHoverWidget.background": p.widgetBg,
            "editorHoverWidget.border": p.widgetBorder,
            "scrollbarSlider.background": p.scrollbar,
            "scrollbarSlider.hoverBackground": p.scrollbar,
            "scrollbarSlider.activeBackground": p.scrollbar,
            focusBorder: "#00000000",
        },
    };
}

export function registerThemes(monaco: Monaco) {
    monaco.editor.defineTheme("oc-light", build(PALETTES.light));
    monaco.editor.defineTheme("oc-dark", build(PALETTES.dark));
    monaco.editor.defineTheme("oc-midnight", build(PALETTES.midnight));
}