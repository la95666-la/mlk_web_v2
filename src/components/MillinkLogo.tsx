import { SVGProps } from "react";

interface LogoProps extends SVGProps<SVGSVGElement> {
  variant?: "dark" | "light";
}

export function MillinkLogo({ variant = "dark", ...props }: LogoProps) {
  const color = variant === "light" ? "#ffffff" : "#1a1a1a";
  const accent = "#3e74ff";
  return (
    <svg
      viewBox="0 0 156 24"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="米林客 Millink"
      {...props}
    >
      <g fill={color}>
        <path d="M2 2h3l4.2 11L13.4 2h3v20h-2.6V7.4l-4.4 11.6h-1.6L3.4 7.4V22H1V2z" />
        <path d="M22 2h2.6v17.4h7.6V22H22V2z" />
        <path d="M36 2h2.6v20H36V2z" />
        <path d="M44 2h2.6l8.4 14.4V2h2.6v20h-2.6L46.6 7.6V22H44V2z" />
        <path d="M64 2h2.6v20H64V2z" />
        <path d="M72 2h2.6v9.4L82 2h3l-8 9.6L86 22h-3.2l-7.4-9.4-2.8 3.4V22H72V2z" />
      </g>
      <circle cx="100" cy="12" r="4" fill={accent} />
      <text
        x="110"
        y="17"
        fontFamily="Pretendard, system-ui, sans-serif"
        fontSize="13"
        fontWeight="700"
        fill={color}
        letterSpacing="0.06em"
      >
        米林客
      </text>
    </svg>
  );
}
