"use client";

import { useId } from "react";

import { cn } from "@/lib/utils";

const EMBER_MARK_PATH =
  "M64.623,29.507c0,0 0,0.001 0,0.001c-0.388,6.964 -3.33,13.541 -8.262,18.473c-1.885,1.885 -3.992,3.992 -6.173,6.173c-11.279,11.28 -11.279,29.567 0,40.846c0,0 0,0 0,0c0,0 0,0 0,0c0.389,-6.965 3.33,-13.542 8.262,-18.474c1.885,-1.884 3.992,-3.992 6.173,-6.173c11.28,-11.279 11.28,-29.566 0,-40.845c0,0 0,-0.001 0,-0.001Zm-14.435,-24.507c0,0 0,0 0,0c-0.389,6.965 -3.33,13.542 -8.262,18.474c-1.885,1.884 -3.992,3.992 -6.174,6.173c-11.279,11.279 -11.279,29.566 0,40.845c0.001,0 0.001,0.001 0.001,0.001c0,0 0,-0.001 0,-0.001c0.388,-6.964 3.33,-13.541 8.262,-18.473c1.884,-1.885 3.992,-3.992 6.173,-6.173c11.279,-11.28 11.279,-29.567 0,-40.846c0,0 0,0 0,0Z";

interface EmberLogoProps {
  className?: string;
  markClassName?: string;
  wordmarkClassName?: string;
  showWordmark?: boolean;
  glowing?: boolean;
}

export function EmberLogo({
  className,
  markClassName,
  wordmarkClassName,
  showWordmark = true,
  glowing = false,
}: EmberLogoProps) {
  const uid = useId().replace(/:/g, "");
  const fillId = `ember-fill-${uid}`;

  return (
    <div className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "relative inline-flex size-8 shrink-0 items-center justify-center",
          glowing && "drop-shadow-[0_0_14px_rgba(194,120,58,0.55)]",
          markClassName
        )}
        aria-hidden={!showWordmark}
      >
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="size-full"
        >
          <defs>
            <linearGradient
              id={fillId}
              x1="20"
              y1="8"
              x2="80"
              y2="92"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#f0c27a" />
              <stop offset="0.5" stopColor="#e8a86a" />
              <stop offset="1" stopColor="#c2783a" />
            </linearGradient>
          </defs>
          <path
            d={EMBER_MARK_PATH}
            fill={`url(#${fillId})`}
            fillRule="evenodd"
            clipRule="evenodd"
          />
        </svg>
      </span>

      {showWordmark ? (
        <span
          className={cn(
            "font-[family-name:var(--font-jakarta)] text-base font-semibold tracking-[-0.03em] text-white",
            wordmarkClassName
          )}
        >
          Ember
        </span>
      ) : (
        <span className="sr-only">Ember</span>
      )}
    </div>
  );
}
