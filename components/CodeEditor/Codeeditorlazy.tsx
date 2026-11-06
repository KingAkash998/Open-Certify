"use client";

import dynamic from "next/dynamic";
import styles from "./Editor.module.css";

/* ------------------------------------------------------------------
   CodeEditorLazy.tsx  -  import THIS in your pages instead of CodeEditor

     import CodeEditor from "@/components/editor/CodeEditorLazy";

   Monaco is large. This wrapper downloads it only in the browser and only
   on pages that really show an editor, so the rest of your site stays fast.
   While it loads, a soft placeholder is shown, so the page does not jump.
------------------------------------------------------------------- */

const CodeEditor = dynamic(() => import("./page"), {
    ssr: false,
    loading: () => <div className={styles.lazy} aria-busy="true" aria-label="Loading code editor" />,
});

export default CodeEditor;
export type { CodeEditorProps, TestCase, CustomRunner } from "./page";