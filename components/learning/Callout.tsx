
interface CalloutProps {
  type?: "info" | "warning" | "tip" | "note";
  title?: string;
  children: React.ReactNode;
}

export const Callout: React.FC<CalloutProps> = ({
  type = "info",
  title,
  children,
}) => {
  const styles = {
    info: "border-primary/40 bg-primary/5 text-foreground",
    warning: "border-warning/40 bg-warning/5 text-foreground",
    tip: "border-success/40 bg-success/5 text-foreground",
    note: "border-border bg-surface-muted text-muted-foreground",
  };

  const icons = {
    info: "ℹ️",
    warning: "⚠️",
    tip: "💡",
    note: "📌",
  };

  return (
    <div
      className={`p-4 my-4 rounded-lg border-l-4 border ${styles[type]} text-sm`}>
      <div className="flex items-center space-x-2 font-medium mb-1">
        <span>{icons[type]}</span>
        <span>{title || type.toUpperCase()}</span>
      </div>
      <div className="leading-relaxed">{children}</div>
    </div>
  );
};
