import { SVGProps } from "react";

const Arrow = ({ className = "" }: SVGProps<SVGSVGElement>) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`transition-transform duration-300 group-hover:translate-x-1 ${className}`}>
      <path
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5 12H19M13 6L 19 12L13 18"
      />
    </svg>
  );
};

export default Arrow;
