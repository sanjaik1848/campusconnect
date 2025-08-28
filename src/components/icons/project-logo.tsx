import type { SVGProps } from "react";

export function ProjectLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <title>Automated Student Attendance System Logo</title>
      <path d="M12 2a10 10 0 1 0 10 10" />
      <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />
      <path d="M12 12a10 10 0 0 0-9.94 9.5" />
    </svg>
  );
}
