import type { ReactNode } from "react";

export const inputClass =
  "w-full rounded-md border border-border bg-transparent px-3 py-2 text-sm outline-none focus:border-primary disabled:opacity-60";

interface TextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id: string;
  hint?: string;
}

export function TextField({ label, id, hint, className = "", ...props }: TextFieldProps) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <input id={id} className={`${inputClass} ${className}`} {...props} />
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

export function FormMessage({ kind, children }: { kind: "error" | "success" | "info"; children: ReactNode }) {
  const color =
    kind === "error"
      ? "border-danger/30 bg-danger/10 text-danger"
      : kind === "success"
        ? "border-success/30 bg-success/10 text-success"
        : "border-border bg-surface-muted text-muted-foreground";

  return (
    <p role={kind === "error" ? "alert" : "status"} className={`rounded-md border p-3 text-sm ${color}`}>
      {children}
    </p>
  );
}

export function FormCard({ title, intro, children }: { title: string; intro?: string; children: ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-md px-4 py-12">
      <div className="glass-strong space-y-6 rounded-lg p-6 sm:p-8">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
          {intro && <p className="text-sm text-muted-foreground">{intro}</p>}
        </div>
        {children}
      </div>
    </div>
  );
}
