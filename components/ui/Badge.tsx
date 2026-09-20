import React from "react";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  variant?:
    | "primary"
    | "secondary"
    | "success"
    | "warning"
    | "danger"
    | "outline"
    | "default";
  size?: "sm" | "md";
}

const variantMap = {
  primary: "bg-primary/10 text-primary border-primary/20",
  secondary: "bg-surface-muted text-muted-foreground border-border",
  success: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  warning: "bg-amber-500/10 text-amber-500 border-amber-500/20",
  danger: "bg-rose-500/10 text-rose-500 border-rose-500/20",
  outline: "bg-transparent text-foreground border-border",
  default: "bg-muted text-foreground",
};

const sizeMap = {
  sm: "text-[10px] px-2 py-0.5 font-mono uppercase tracking-wider",
  md: "text-xs px-2.5 py-1 font-medium",
};


export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "primary",
  size = "sm",
  className = "",
  ...props
}) => {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full border transition-colors ${variantMap[variant]} ${sizeMap[size]} ${className}`}
      {...props}>
      {children}
    </span>
  );
};


