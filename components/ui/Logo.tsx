
export const Logo: React.FC<{ className?: string }> = ({
  className = "h-7 w-auto",
}) => {
  return (
    <div className="flex items-center space-x-2.5">
      <svg
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}>
        <rect width="32" height="32" rx="6" fill="hsl(var(--surface-muted))" />
        <path
          d="M8 12L16 7L24 12L16 17L8 12Z"
          stroke="hsl(var(--primary))"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M8 17L16 22L24 17"
          stroke="hsl(var(--foreground))"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.4"
        />
        <path
          d="M8 22L16 27L24 22"
          stroke="hsl(var(--primary))"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="16" cy="12" r="2" fill="hsl(var(--primary))" />
      </svg>
      <span className="font-bold text-base tracking-tight">
        OpenCertify<span className="text-primary">.dev</span>
      </span>
    </div>
  );
};
