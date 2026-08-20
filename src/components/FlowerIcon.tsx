import type { CSSProperties } from "react";

interface FlowerIconProps {
  size?: number;
  color?: string;
  className?: string;
  style?: CSSProperties;
}

export default function FlowerIcon({
  size = 24,
  color = "#a8c2e0",
  className,
  style,
}: FlowerIconProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      width={size}
      height={size}
      className={className}
      style={style}
      aria-hidden="true"
    >
      <g fill={color}>
        <circle cx="20" cy="12.2" r="6.4" />
        <circle cx="11" cy="17.7" r="6.4" />
        <circle cx="14.2" cy="28" r="6.4" />
        <circle cx="25.8" cy="28" r="6.4" />
        <circle cx="29" cy="17.7" r="6.4" />
      </g>
      <circle cx="20" cy="20" r="3.6" fill="#d8b98a" />
    </svg>
  );
}
