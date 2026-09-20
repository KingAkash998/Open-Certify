import { SVGProps } from "react";


const StartSign =  ({ className = "", }: SVGProps<SVGSVGElement>) =>  {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      className= {className}>
      <path
        d="M6 4L20 12L6 20V4Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default StartSign;
