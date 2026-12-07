"use client";

import { useState } from "react";

export type MotifKind =
  | "quarter"
  | "diagonal"
  | "bowtie"
  | "rings"
  | "dot"
  | "stripes"
  | "half";

export type MotifTone = "cobalt" | "white" | "sun" | "sky" | "ink";

function Shape({ kind }: { kind: MotifKind }) {
  switch (kind) {
    case "quarter":
      return <path d="M0 100V0A100 100 0 0 1 100 100Z" fill="currentColor" />;
    case "diagonal":
      return <path d="M0 0L100 100H0Z" fill="currentColor" />;
    case "bowtie":
      return (
        <g fill="currentColor">
          <path d="M0 100V50A50 50 0 0 1 50 100Z" />
          <path d="M100 0V50A50 50 0 0 1 50 0Z" />
        </g>
      );
    case "rings":
      return (
        <g fill="none" stroke="currentColor" strokeWidth="12">
          <circle cx="0" cy="100" r="22" />
          <circle cx="0" cy="100" r="46" />
          <circle cx="0" cy="100" r="70" />
          <circle cx="0" cy="100" r="94" />
        </g>
      );
    case "dot":
      return <circle cx="50" cy="50" r="34" fill="currentColor" />;
    case "stripes":
      return (
        <path
          d="M-10 30L30 -10M-10 65L65 -10M-10 100L100 -10M35 110L110 35M70 110L110 70"
          fill="none"
          stroke="currentColor"
          strokeWidth="14"
        />
      );
    case "half":
      return <path d="M0 100A50 50 0 0 1 100 100Z" fill="currentColor" />;
  }
}

/**
 * Um azulejo decorativo. Como nas composições de Athos Bulcão, o mesmo
 * módulo muda de sentido quando gira 90°: gira ao passar o mouse e ao tocar.
 */
export function Motif({
  kind,
  tone,
  rot = 0,
  index = 0,
  hideOnSmall = false,
}: {
  kind: MotifKind;
  tone: MotifTone;
  rot?: 0 | 90 | 180 | 270;
  index?: number;
  hideOnSmall?: boolean;
}) {
  const [turn, setTurn] = useState<number>(rot);
  const advance = () => setTurn((t) => t + 90);

  return (
    <div
      className={`tile tile--${tone}${hideOnSmall ? " hide-sm" : ""}`}
      aria-hidden="true"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") advance();
      }}
      onClick={advance}
      style={
        {
          "--r": `${turn}deg`,
          "--i": index,
        } as React.CSSProperties
      }
    >
      <svg viewBox="0 0 100 100" focusable="false">
        <Shape kind={kind} />
      </svg>
    </div>
  );
}
