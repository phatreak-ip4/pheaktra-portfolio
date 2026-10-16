import type { SVGProps } from "react";

const GitLab = (props: SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      fill="#E24329"
      d="M23.955 13.587l-1.342-4.135-2.664-8.189c-.135-.423-.732-.423-.867 0L16.418 9.45H7.582L4.918 1.263c-.135-.423-.732-.423-.867 0L1.387 9.452.045 13.587c-.121.375.014.789.331 1.023L12 23.054l11.624-8.444c.317-.234.452-.648.331-1.023z"
    />
    <path fill="#FC6D26" d="M12 23.054l-4.418-13.604h8.836L12 23.054z" />
    <path
      fill="#FCA326"
      d="M12 23.054L7.582 9.45H1.387l10.613 13.604zM12 23.054l4.418-13.604h6.195L12 23.054z"
    />
  </svg>
);

export { GitLab };
