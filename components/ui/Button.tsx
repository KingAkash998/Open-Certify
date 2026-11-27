import React from "react";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "glass"
  | "destructive"
  | "success"
  | "link";

export type ButtonSize = "xs" | "sm" | "md" | "lg" | "icon";

const baseStyles =
  "inline-flex cursor-pointer items-center justify-center font-medium border border-transparent transition-all duration-150 ease-out hover:-translate-y-px hover:shadow-md active:translate-y-0 active:scale-[0.98] active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:shadow-none rounded-md";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-primary text-primary-foreground hover:brightness-110",
  secondary: "bg-surface-muted text-foreground hover:bg-muted border-border",
  outline: "border-border bg-transparent hover:bg-surface-muted text-foreground",
  ghost: "bg-transparent hover:bg-surface-muted text-foreground",
  glass: "glass glass-hover text-foreground hover:bg-surface-muted/60",
  destructive: "bg-danger text-danger-foreground hover:brightness-110",
  success: "bg-success text-success-foreground hover:brightness-110",
  link: "text-primary underline-offset-4 hover:underline hover:translate-y-0 hover:shadow-none p-0 h-auto",
};

const sizes: Record<ButtonSize, string> = {
  xs: "text-xs px-2.5 py-1",
  sm: "text-sm px-3 py-1.5",
  md: "text-sm px-4 py-2",
  lg: "text-base px-6 py-3",
  icon: "h-9 w-9 p-0",
};

// Gives a link the same look as a button, so a link can be styled without nesting a button inside it.
export function buttonClasses({
  variant = "primary",
  size = "md",
  className = "",
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = "primary",
      size = "md",
      isLoading = false,
      disabled = false,
      leftIcon,
      rightIcon,
      className = "",
      ...props
    },
    ref,
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={buttonClasses({ variant, size, className })}
        {...props}
      >
        {isLoading ? (
          <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
        ) : leftIcon ? (
          <span className="mr-2 inline-flex">{leftIcon}</span>
        ) : null}
        {children}
        {!isLoading && rightIcon && <span className="ml-2 inline-flex">{rightIcon}</span>}
      </button>
    );
  },
);

Button.displayName = "Button";
