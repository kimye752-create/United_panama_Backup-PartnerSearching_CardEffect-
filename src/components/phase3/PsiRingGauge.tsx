"use client";

import { motion } from "framer-motion";

interface PsiRingGaugeProps {
  /** PSI 값 — 0~100으로 클램프 */
  value: number;
  mainText: string;
  subText: string;
  bgColor: string;
  fillColor: string;
}

const RING_RADIUS = 50;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

function formatPsi(value: number): string {
  return value.toFixed(1).replace(/\.0$/u, "");
}

/** Top10 카드 중앙의 원형 PSI 게이지 (120×120) */
export function PsiRingGauge({ value, mainText, subText, bgColor, fillColor }: PsiRingGaugeProps) {
  const clamped = Math.min(100, Math.max(0, value));
  const dashOffset = RING_CIRCUMFERENCE * (1 - clamped / 100);

  return (
    <svg width="120" height="120" viewBox="0 0 120 120" aria-hidden>
      <g transform="rotate(-90 60 60)">
        <circle cx="60" cy="60" r={RING_RADIUS} fill="none" stroke={bgColor} strokeWidth="9" />
        <motion.circle
          cx="60"
          cy="60"
          r={RING_RADIUS}
          fill="none"
          stroke={fillColor}
          strokeWidth="9"
          strokeDasharray={RING_CIRCUMFERENCE}
          strokeLinecap="round"
          initial={false}
          animate={{ strokeDashoffset: dashOffset }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />
      </g>
      <text x="60" y="58" textAnchor="middle" dominantBaseline="central" fontSize="30" fontWeight="500" fill={mainText}>
        {formatPsi(value)}
      </text>
      <text x="60" y="82" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="500" fill={subText}>
        PSI
      </text>
    </svg>
  );
}
