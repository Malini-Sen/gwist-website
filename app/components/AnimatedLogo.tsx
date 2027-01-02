"use client";

import React, { useId } from "react";
import Image from "next/image";

interface CircuitPath {
  d: string;
  len: number;
}

// 46 skeleton-extracted circuit wire paths aligned to public/logo.png (920x271)
const EXACT_PATHS: CircuitPath[] = [
  { d: "M79 183 L79 223", len: 40.0 },
  { d: "M85 50 L130 63 L134 66", len: 55.6 },
  { d: "M89 97 L43 109", len: 51.0 },
  { d: "M137 66 L177 84", len: 47.5 },
  { d: "M146 150 L172 150", len: 26.8 },
  { d: "M151 140 L178 141", len: 27.4 },
  { d: "M186 163 L186 219", len: 56.0 },
  { d: "M194 194 L193 215", len: 21.4 },
  { d: "M195 148 L195 187", len: 39.8 },
  { d: "M202 146 L202 187", len: 41.0 },
  { d: "M260 101 L254 130 L267 143", len: 49.9 },
  { d: "M270 163 L271 203", len: 40.4 },
  { d: "M271 51 L264 85", len: 36.9 },
  { d: "M279 155 L280 213", len: 58.4 },
  { d: "M288 145 L288 207", len: 62.0 },
  { d: "M292 225 L323 226", len: 31.4 },
  { d: "M295 215 L299 217 L315 216", len: 21.2 },
  { d: "M305 169 L307 171 L318 209", len: 45.4 },
  { d: "M383 51 L364 108", len: 64.9 },
  { d: "M416 172 L396 228", len: 64.3 },
  { d: "M419 170 L422 173 L442 227", len: 66.5 },
  { d: "M457 132 L455 135 L457 138 L460 138 L462 135 L459 132", len: 19.3 },
  { d: "M459 77 L458 131", len: 55.2 },
  { d: "M463 152 L434 163", len: 33.6 },
  { d: "M477 80 L476 119", len: 39.4 },
  { d: "M491 67 L470 67 L467 71 L467 149", len: 105.1 },
  { d: "M493 58 L461 59", len: 32.4 },
  { d: "M497 48 L465 49", len: 32.4 },
  { d: "M527 183 L527 220", len: 37.8 },
  { d: "M535 181 L536 220 L534 222 L533 230", len: 50.7 },
  { d: "M543 188 L543 208", len: 20.0 },
  { d: "M544 209 L549 214 L549 222 L545 225", len: 20.3 },
  { d: "M556 210 L556 230", len: 20.0 },
  { d: "M614 209 L594 210", len: 20.4 },
  { d: "M621 117 L633 121 L648 129", len: 32.0 },
  { d: "M638 211 L636 213 L599 214", len: 41.1 },
  { d: "M642 218 L637 222 L613 222", len: 30.7 },
  { d: "M649 211 L652 214 L683 229", len: 41.5 },
  { d: "M657 134 L657 155", len: 21.0 },
  { d: "M658 133 L661 133 L665 137 L708 158", len: 60.4 },
  { d: "M707 163 L689 229", len: 73.5 },
  { d: "M811 156 L810 193", len: 37.4 },
  { d: "M820 162 L825 168 L830 169 L829 206", len: 50.9 },
  { d: "M820 180 L820 201 L818 203", len: 23.8 },
  { d: "M826 74 L825 141", len: 67.4 },
  { d: "M839 153 L839 204 L837 212", len: 59.8 },
];

// Circular PCB node positions detected from public/logo.png (920x271)
const MAJOR_NODES = [
  { x: 54, y: 142, r: 5.8 },
  { x: 74, y: 175, r: 5.2 },
  { x: 136, y: 66, r: 7.5 },
  { x: 146, y: 145, r: 5.0 },
  { x: 148, y: 217, r: 5.8 },
  { x: 165, y: 70, r: 4.8 },
  { x: 199, y: 145, r: 4.8 },
  { x: 263, y: 90, r: 7.0 },
  { x: 268, y: 160, r: 5.0 },
  { x: 306, y: 173, r: 5.4 },
  { x: 361, y: 115, r: 7.2 },
  { x: 376, y: 73, r: 5.4 },
  { x: 415, y: 197, r: 7.2 },
  { x: 450, y: 149, r: 5.4 },
  { x: 530, y: 221, r: 4.2 },
  { x: 554, y: 209, r: 4.2 },
  { x: 627, y: 119, r: 7.2 },
  { x: 655, y: 214, r: 5.8 },
  { x: 658, y: 133, r: 5.8 },
  { x: 672, y: 64, r: 7.2 },
  { x: 711, y: 164, r: 6.8 },
  { x: 812, y: 160, r: 5.0 },
  { x: 821, y: 75, r: 7.8 },
  { x: 836, y: 146, r: 4.8 },
].map((n) => ({
  ...n,
  delay: ((n.x / 920) * 3.5).toFixed(2),
}));

interface AnimatedLogoProps {
  className?: string;
  eyeBgColor?: string;
}

const AnimatedLogo = ({
  className = "",
  eyeBgColor = "#f5f1eb",
}: AnimatedLogoProps) => {
  const uid = useId().replace(/:/g, "");

  return (
    <div
      className={`relative select-none ${className}`}
      style={{ aspectRatio: "920 / 271" }}
    >
      <Image
        src="/logo.png"
        alt="GWiST - Girls and Women in STEM"
        width={920}
        height={271}
        className="relative block w-full h-full object-contain"
        style={{ zIndex: 1 }}
        priority
      />

      <svg
        viewBox="0 0 920 271"
        aria-hidden="true"
        className="gwist-logo-anim pointer-events-none absolute inset-0 w-full h-full overflow-visible"
        style={{ zIndex: 2 }}
      >
        <defs>
          <radialGradient id={`${uid}-white-halo`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="40%" stopColor="#ffffff" stopOpacity="0.64" />
            <stop offset="78%" stopColor="#ffffff" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>

          <linearGradient
            id={`${uid}-hair-grad`}
            x1="0%"
            y1="50%"
            x2="100%"
            y2="45%"
          >
            <stop offset="0%" stopColor="#127F68" stopOpacity="0.98" />
            <stop offset="72%" stopColor="#117D66" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#117D66" stopOpacity="0" />
          </linearGradient>

          <linearGradient
            id={`${uid}-hair-grad-soft`}
            x1="0%"
            y1="45%"
            x2="100%"
            y2="55%"
          >
            <stop offset="0%" stopColor="#137E6A" stopOpacity="0.94" />
            <stop offset="68%" stopColor="#118169" stopOpacity="0.62" />
            <stop offset="100%" stopColor="#118169" stopOpacity="0" />
          </linearGradient>

          <filter
            id={`${uid}-wire-glow`}
            x="-40%"
            y="-40%"
            width="180%"
            height="180%"
          >
            <feGaussianBlur stdDeviation="1.8" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter
            id={`${uid}-node-glow`}
            x="-50%"
            y="-50%"
            width="200%"
            height="200%"
          >
            <feGaussianBlur stdDeviation="2.0" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Organic flowing hair wisps on the girl's silhouette in "I" */}
        <g>
          <path fill={`url(#${uid}-hair-grad)`}>
            <animate
              attributeName="d"
              dur="4.73s"
              repeatCount="indefinite"
              calcMode="spline"
              keyTimes="0;0.33;0.66;1"
              keySplines="0.45 0 0.55 1;0.45 0 0.55 1;0.45 0 0.55 1"
              values="
                M549 78 C563 86, 574 95, 588 94 C575 101, 562 97, 549 88 Z;
                M549 78 C562 82, 577 88, 594 97 C578 99, 563 95, 549 88 Z;
                M549 78 C564 89, 576 92, 591 91 C576 98, 563 96, 549 88 Z;
                M549 78 C563 86, 574 95, 588 94 C575 101, 562 97, 549 88 Z
              "
            />
          </path>
          <path fill={`url(#${uid}-hair-grad-soft)`}>
            <animate
              attributeName="d"
              dur="5.45s"
              repeatCount="indefinite"
              calcMode="spline"
              keyTimes="0;0.35;0.7;1"
              keySplines="0.45 0 0.55 1;0.45 0 0.55 1;0.45 0 0.55 1"
              values="
                M551 104 C567 110, 580 119, 598 115 C583 124, 568 122, 551 114 Z;
                M551 104 C566 114, 583 114, 601 122 C583 125, 567 120, 551 114 Z;
                M551 104 C568 108, 581 121, 596 118 C581 126, 566 121, 551 114 Z;
                M551 104 C567 110, 580 119, 598 115 C583 124, 568 122, 551 114 Z
              "
            />
          </path>
          <path fill={`url(#${uid}-hair-grad)`}>
            <animate
              attributeName="d"
              dur="5.09s"
              repeatCount="indefinite"
              calcMode="spline"
              keyTimes="0;0.5;1"
              keySplines="0.45 0 0.55 1;0.45 0 0.55 1"
              values="
                M551 126 C565 131, 576 139, 590 140 C575 144, 563 139, 551 134 Z;
                M551 126 C564 134, 578 135, 593 144 C577 146, 564 140, 551 134 Z;
                M551 126 C565 131, 576 139, 590 140 C575 144, 563 139, 551 134 Z
              "
            />
          </path>
          <path
            fill="none"
            stroke="#127F68"
            strokeWidth={1.2}
            strokeLinecap="round"
            opacity={0.5}
          >
            <animate
              attributeName="d"
              dur="4.73s"
              repeatCount="indefinite"
              values="
                M553 84 C569 91, 583 96, 596 93;
                M553 84 C568 88, 585 93, 600 98;
                M553 84 C569 91, 583 96, 596 93
              "
            />
          </path>
          <path
            fill="none"
            stroke="#137E6A"
            strokeWidth={1.1}
            strokeLinecap="round"
            opacity={0.45}
          >
            <animate
              attributeName="d"
              dur="5.45s"
              repeatCount="indefinite"
              values="
                M554 110 C572 117, 588 122, 604 118;
                M554 110 C572 114, 590 120, 607 125;
                M554 110 C572 117, 588 122, 604 118
              "
            />
          </path>
        </g>

        {/* Slow natural blinking eye on the girl's silhouette in "I" */}
        <g>
          <ellipse
            className="gwist-eye-slit-slow"
            cx={527.5}
            cy={96.5}
            rx={3.9}
            ry={1.75}
            transform="rotate(-8 527.5 96.5)"
            fill={eyeBgColor}
          />
          <circle
            className="gwist-eye-slit-slow"
            cx={525.9}
            cy={96.6}
            r={1.25}
            fill="#0b4f41"
          />
          <path
            className="gwist-eye-lash-slow"
            d="M524 95.5 C520 94.5, 517 93.3, 515.6 92.4"
            fill="none"
            stroke="#127F68"
            strokeWidth={1.5}
            strokeLinecap="round"
          />
          <path
            className="gwist-eye-lid-slow"
            d="M515 91.5 L524.5 94 L524 97 L515 95 Z"
            fill={eyeBgColor}
          />
        </g>

        {/* Dimmed interior tracks + continuous pure-white circuit pulses */}
        <g>
          {EXACT_PATHS.map((p, idx) => (
            <path
              key={`base-${idx}`}
              d={p.d}
              fill="none"
              stroke="rgba(16, 78, 70, 0.36)"
              strokeWidth={2.6}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}
          <g filter={`url(#${uid}-wire-glow)`}>
            {EXACT_PATHS.map((p, idx) => {
              const delay = (((idx * 1.6180339) % 1) * 5.8).toFixed(2);
              const cls =
                p.len < 45 ? "gwist-wire-bolt-short" : "gwist-wire-bolt";
              return (
                <path
                  key={`bolt-${idx}`}
                  d={p.d}
                  pathLength={100}
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth={3.2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={cls}
                  style={{ animationDelay: `${delay}s` }}
                />
              );
            })}
          </g>
        </g>

        {/* Pure white spark nodes */}
        <g filter={`url(#${uid}-node-glow)`}>
          {MAJOR_NODES.map((n, idx) => (
            <g key={`node-${idx}`}>
              <circle
                cx={n.x}
                cy={n.y}
                r={n.r * 1.68}
                fill={`url(#${uid}-white-halo)`}
                className="gwist-spark-halo"
                style={{ animationDelay: `${n.delay}s` }}
              />
              <circle
                cx={n.x}
                cy={n.y}
                r={n.r * 0.58}
                fill="#ffffff"
                className="gwist-spark-core"
                style={{ animationDelay: `${n.delay}s` }}
              />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
};

export default AnimatedLogo;
