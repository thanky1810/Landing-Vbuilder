import * as React from "react";

export function TikTokIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 448 512"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor" // 👈 rất quan trọng
      {...props}
    >
      <path d="M448,209.9a210.1,210.1,0,0,1-122.1-39.2v97.6a139.4,139.4,0,1,1-123-138v89.6h-58a59,59,0,1,0,42.5,99.5..." />
    </svg>
  );
}
