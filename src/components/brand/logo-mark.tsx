import { cn } from "@/lib/utils";

type LogoMarkProps = {
  className?: string;
  title?: string;
};

/**
 * Theme-native SG monogram (pure SVG).
 * Matches portfolio cyan → blue → purple — no PNG plate in the header.
 */
export function LogoMark({ className, title = "Shrikrushna Gaikwad" }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("block", className)}
      role="img"
      aria-label={title}
    >
      <defs>
        <linearGradient id="sgBrand" x1="8" y1="4" x2="56" y2="60" gradientUnits="userSpaceOnUse">
          <stop stopColor="#00E5FF" />
          <stop offset="0.5" stopColor="#2979FF" />
          <stop offset="1" stopColor="#AA00FF" />
        </linearGradient>
      </defs>

      {/* S */}
      <path
        d="M42.5 16.5c0-5.2-4.6-8.8-12.2-8.8-8.4 0-13.6 3.9-14.4 10.6h7.6c.5-2.7 2.8-4.3 6.6-4.3 3.4 0 5.4 1.4 5.4 3.6 0 2.1-1.6 3.3-6.4 4.7l-4.4 1.3c-7 2.1-10.6 5.7-10.6 11.7 0 7.1 5.6 11.7 14.9 11.7 8.7 0 14.5-4.4 15.3-11.3h-7.8c-.6 3.1-3.3 5-7.4 5-4 0-6.4-1.8-6.4-4.5 0-2.3 1.7-3.7 6.5-5.2l4.6-1.4c7.5-2.2 11.3-6.1 11.3-12.8z"
        fill="url(#sgBrand)"
      />

      {/* G */}
      <path
        d="M54 28.5h-7.2v5.4c0 6.4-3.6 10.2-10.4 10.2-6.4 0-10.2-3.9-10.2-10.7V18h-7.4v15.8c0 11.1 6.5 17.6 17.6 17.6 7.1 0 12.2-3 14.7-8.2l.5 6.6H54V28.5z"
        fill="url(#sgBrand)"
      />

      {/* </> */}
      <text
        x="52"
        y="22"
        fill="#00E5FF"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
        fontSize="9"
        fontWeight="700"
        textAnchor="middle"
      >
        {"</>"}
      </text>
    </svg>
  );
}
