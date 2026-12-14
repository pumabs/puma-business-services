"use client";

import { useChristmasSeason } from "./useChristmasSeason";

export default function ChristmasDecoration({ variant }: { variant: "lights" | "logo" | "dashboard" }) {
  const active = useChristmasSeason();
  if (!active) return null;

  if (variant === "lights") {
    return (
      <div className="christmas-lights" aria-hidden="true">
        {Array.from({ length: 36 }, (_, index) => <i key={index} />)}
      </div>
    );
  }

  return (
    <svg
      className={`christmas-hat christmas-hat--${variant}`}
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 52 40"
    >
      <path d="M8 30C11 15 19 3 31 4c8 1 13 6 15 16l-7 4-6-8-1 13Z" fill="#e83d45" />
      <path d="m33 16 6 8 4-2c-2-6-5-10-10-12Z" fill="#b62437" />
      <path d="M8 27c8-1 17-2 25-1a5 5 0 0 1 0 10c-9-1-17 0-24 1a5 5 0 0 1-1-10Z" fill="#fffaf7" />
      <circle cx="46" cy="22" r="5" fill="#fffaf7" />
    </svg>
  );
}
