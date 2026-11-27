"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { CertificationOutline } from "@/types/learning";
import { Badge } from "@/components/ui/Badge";
import { buttonClasses } from "@/components/ui/Button";
import { sendJson } from "@/features/auth/client";
import { FormMessage, inputClass } from "@/components/forms/fields";
import { contentTemplate } from "@/lib/content-templates";
import type { TemplateKind } from "@/lib/content-templates";

interface EditorState {
  kind: TemplateKind;
  action: "create" | "update";
  moduleSlug: string;
  slug: string | null;
  text: string;
  afterSlug: string | null;
}

// Add, change, and delete certifications, modules, lessons, and labs, all from this one page.
// The owner's changes go live at once. An admin's changes are sent to the owner for approval.
export default function ContentManager({
  certifications,
  role,
}: {
  certifications: CertificationOutline[];
  role: "owner" | "admin";
}) {
  const router = useRouter();
  const [certSlug, setCertSlug] = useState(certifications[0]?.slug ?? "");
  const [editor, setEditor] = useState<EditorState | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  const cert = certifications.find((c) => c.slug === certSlug);
  const editorModule = cert?.modules.find((m) => m.slug === editor?.moduleSlug);
  const saveLabel = role === "owner" ? "Save to the live site" : "Send to the owner for approval";

  function startCreate(kind: TemplateKind, moduleSlug = "") {
    setError("");
    setNotice("");
    setEditor({
      kind,
      action: "create",
      moduleSlug,
      slug: null,
      text: contentTemplate(kind, { certId: cert?.id, moduleCount: cert?.modules.length }),
      afterSlug: null,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function startEdit(kind: TemplateKind, slug: string, moduleSlug = "") {
    setError("");
    setNotice("");
    setBusy(true);

    const query = new URLSearchParams({ kind, slug, cert: certSlug });
    if (moduleSlug) query.set("module", moduleSlug);

    try {
      const response = await fetch(`/api/admin/content?${query}`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Could not load it.");
      setEditor({ kind, action: "update", moduleSlug, slug, text: JSON.stringify(data.doc, null, 2), afterSlug: null });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (problem) {
      setError(problem instanceof Error ? problem.message : "Could not load it.");
    }
    setBusy(false);
  }

  async function send(
    action: "create" | "update" | "delete",
    kind: TemplateKind,
    slug: string | null,
    moduleSlug: string,
    payload?: unknown,
    afterSlug?: string | null,
  ) {
    setBusy(true);
    setError("");
    setNotice("");

    // A new certification has no certification address yet. Everything else lives inside one.
    const certAddress = kind === "certification" ? (slug ?? "") : certSlug;

    const result = await sendJson<{ pending?: boolean }>("/api/admin/content", {
      kind,
      action,
      certSlug: certAddress,
      moduleSlug: kind === "lesson" || kind === "lab" ? moduleSlug : "",
      slug: slug ?? "",
      payload,
      afterSlug,
    });

    if (result.ok) {
      setNotice(
        result.data.pending
          ? "Sent. The owner will review it, and it goes live after approval."
          : "Saved. The live site shows it within a minute.",
      );
      setEditor(null);
      router.refresh();
    } else {
      setError(result.data.error ?? "Could not save.");
    }
    setBusy(false);
  }

  function save() {
    if (!editor) return;

    let payload: unknown;
    try {
      payload = JSON.parse(editor.text);
    } catch {
      setError("The content is not valid JSON. Check the commas, quotes, and brackets.");
      return;
    }

    const slug = editor.action === "update" ? editor.slug : null;
    void send(editor.action, editor.kind, slug, editor.moduleSlug, payload, editor.afterSlug);
  }

  function remove(kind: TemplateKind, slug: string, name: string, moduleSlug = "") {
    const warning =
      kind === "certification" || kind === "module" ? `Delete "${name}" and everything inside it?` : `Delete "${name}"?`;
    const extra = role === "admin" ? " The owner has to approve it first." : " This cannot be undone.";
    if (window.confirm(warning + extra)) void send("delete", kind, slug, moduleSlug);
  }

  const small = buttonClasses({ variant: "secondary", size: "xs" });
  const danger = buttonClasses({ variant: "ghost", size: "xs", className: "text-danger" });

  return (
    <div className="space-y-5">
      {notice && <FormMessage kind="success">{notice}</FormMessage>}
      {error && <FormMessage kind="error">{error}</FormMessage>}

      {editor && (
        <section className="glass-strong space-y-3 rounded-lg p-4" aria-label="Editor">
          <h2 className="text-sm font-semibold capitalize">
            {editor.action === "create" ? "New" : "Editing"} {editor.kind}
            {editor.slug ? `: ${editor.slug}` : ""}
            {editorModule ? ` (in ${editorModule.title})` : ""}
          </h2>

          {editor.action === "create" && (editor.kind === "lesson" || editor.kind === "lab") && editorModule && (
            <div className="space-y-1.5">
              <label htmlFor="place-after" className="text-sm font-medium">
                Where does it go?
              </label>
              <select
                id="place-after"
                className={inputClass}
                value={editor.afterSlug === null ? "__end" : editor.afterSlug === "" ? "__start" : editor.afterSlug}
                onChange={(event) => {
                  const value = event.target.value;
                  setEditor({ ...editor, afterSlug: value === "__end" ? null : value === "__start" ? "" : value });
                }}
              >
                <option value="__end">At the end of the module</option>
                <option value="__start">At the start of the module</option>
                {editorModule.lessons.map((item) => (
                  <option key={item.slug} value={item.slug}>
                    After: {item.title}
                  </option>
                ))}
              </select>
            </div>
          )}

          <textarea
            value={editor.text}
            onChange={(event) => setEditor({ ...editor, text: event.target.value })}
            spellCheck={false}
            aria-label="Content as JSON"
            className={`${inputClass} h-96 font-mono text-xs leading-relaxed`}
          />

          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={save} disabled={busy} className={buttonClasses({ variant: "primary", size: "sm" })}>
              {busy ? "Saving…" : saveLabel}
            </button>
            <button type="button" onClick={() => setEditor(null)} className={buttonClasses({ variant: "ghost", size: "sm" })}>
              Cancel
            </button>
          </div>
        </section>
      )}

      <section className="glass space-y-3 rounded-lg p-4">
        <label htmlFor="cert-select" className="text-sm font-semibold">
          Certification
        </label>
        <select id="cert-select" value={certSlug} onChange={(event) => { setCertSlug(event.target.value); setEditor(null); }} className={inputClass}>
          {certifications.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.title}
            </option>
          ))}
        </select>
        <div className="flex flex-wrap gap-2">
          {cert && (
            <>
              <button type="button" className={small} disabled={busy} onClick={() => startEdit("certification", cert.slug)}>
                Edit certification
              </button>
              <button type="button" className={danger} disabled={busy} onClick={() => remove("certification", cert.slug, cert.title)}>
                Delete
              </button>
            </>
          )}
          <button type="button" className={small} disabled={busy} onClick={() => startCreate("certification")}>
            New certification
          </button>
        </div>
      </section>

      {cert && (
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-semibold">Modules in {cert.title}</h2>
            <button type="button" className={buttonClasses({ variant: "primary", size: "sm" })} disabled={busy} onClick={() => startCreate("module")}>
              New module
            </button>
          </div>

          {cert.modules.length === 0 && <p className="glass rounded-lg p-4 text-sm text-muted-foreground">No modules yet. Add the first one.</p>}

          {cert.modules.map((mod) => (
            <article key={mod.slug} className="glass space-y-3 rounded-lg p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-semibold">
                  {mod.order}. {mod.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  <button type="button" className={small} disabled={busy} onClick={() => startCreate("lesson", mod.slug)}>
                    Add lesson
                  </button>
                  <button type="button" className={small} disabled={busy} onClick={() => startCreate("lab", mod.slug)}>
                    Add lab
                  </button>
                  <button type="button" className={small} disabled={busy} onClick={() => startEdit("module", mod.slug)}>
                    Edit module
                  </button>
                  <button type="button" className={danger} disabled={busy} onClick={() => remove("module", mod.slug, mod.title)}>
                    Delete module
                  </button>
                </div>
              </div>

              <ol className="space-y-1">
                {mod.lessons.map((item, index) => (
                  <li key={item.slug} className="flex flex-wrap items-center justify-between gap-2 rounded-md px-3 py-2 hover:bg-surface-muted">
                    <span className="flex min-w-0 items-center gap-2 text-sm">
                      <span className="text-muted-foreground">{index + 1}.</span>
                      <span className="truncate">{item.title}</span>
                      {item.kind === "lab" && <Badge variant="primary">Lab</Badge>}
                    </span>
                    <span className="flex gap-1">
                      <button type="button" className={small} disabled={busy} onClick={() => startEdit(item.kind, item.slug, mod.slug)}>
                        Edit
                      </button>
                      <button type="button" className={danger} disabled={busy} onClick={() => remove(item.kind, item.slug, item.title, mod.slug)}>
                        Delete
                      </button>
                    </span>
                  </li>
                ))}
                {mod.lessons.length === 0 && <li className="px-3 text-sm text-muted-foreground">No lessons or labs yet.</li>}
              </ol>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}
