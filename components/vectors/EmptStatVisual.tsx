
export const EmptyStateVisual: React.FC<{ message?: string }> = ({
  message = "No certifications found",
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center">
      <svg
        className="w-24 h-24 mb-4"
        viewBox="0 0 96 96"
        fill="none"
        xmlns="http://www.w3.org/2000/svg">
        <circle
          cx="48"
          cy="48"
          r="40"
          fill="hsl(var(--surface-muted))"
          stroke="hsl(var(--border))"
          strokeWidth="2"
        />
        <rect
          x="32"
          y="32"
          width="32"
          height="32"
          rx="4"
          stroke="hsl(var(--muted-foreground))"
          strokeWidth="2"
          strokeDasharray="4 4"
        />
        <path
          d="M40 48H56"
          stroke="hsl(var(--muted-foreground))"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <p className="text-sm font-medium text-foreground">{message}</p>
      <p className="text-xs text-muted-foreground mt-1">
        Check back soon or select another category.
      </p>
    </div>
  );
};
