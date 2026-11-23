export const PythonIcon: React.FC<{ className?: string }> = ({
  className = "w-6 h-6",
}) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg">
    {/* Blue Python half */}
    <path
      fill="#3776AB"
      d="M11.9 2C7.4 2 7.25 4.2 7.25 4.2v2.9h4.75v.9H5.35S2 7.6 2 12.1c0 4.5 2.9 4.35 2.9 4.35h1.75v-3.05s-.1-2.9 2.85-2.9h4.75s2.75.05 2.75-2.8V4.55S17.45 2 11.9 2Zm-2.6 1.55a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8Z"
    />

    {/* Yellow Python half */}
    <path
      fill="#FFD43B"
      d="M12.1 22c4.5 0 4.65-2.2 4.65-2.2v-2.9H12v-.9h6.65S22 16.4 22 11.9c0-4.5-2.9-4.35-2.9-4.35h-1.75v3.05s.1 2.9-2.85 2.9H9.75S7 13.45 7 16.3v3.15S6.55 22 12.1 22Zm2.6-1.55a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Z"
    />
  </svg>
);
export const AIIcon: React.FC<{ className?: string }> = ({
  className = "w-6 h-6",
}) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round">
    <path d="M12 2a8 8 0 0 0-8 8c0 5.25 7 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

export const CppIcon: React.FC<{ className?: string }> = ({
  className = "w-6 h-6",
}) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round">
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
    <line x1="12" y1="9" x2="12" y2="15" />
    <line x1="9" y1="12" x2="15" y2="12" />
  </svg>
);

export const BackendIcon: React.FC<{ className?: string }> = ({
  className = "w-6 h-6",
}) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
    <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
    <line x1="6" y1="6" x2="6.01" y2="6" />
    <line x1="6" y1="18" x2="6.01" y2="18" />
  </svg>
);
