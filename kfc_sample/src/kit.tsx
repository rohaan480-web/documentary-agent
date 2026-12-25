import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

export const HEAVY = "Anton";
export const SERIF = "Instrument Serif";
loadFont({ family: HEAVY, url: staticFile("fonts/Anton.woff2"), weight: "400" });
loadFont({ family: SERIF, url: staticFile("fonts/InstrumentSerif-Italic.woff2"), style: "italic", weight: "400" });

export const C = {
  cream: "#efe6d2",
  paper: "#e6dcc3",
  ink: "#1b1712",
  red: "#d62718",
  mustard: "#f0b13a",
  green: "#2e8b4f",
  felt: "#8e1b17",
};

export const FPS = 30;
export const WHIP = 6; // frames of whip-pan overlap between scenes

const outQuint = Easing.bezier(0.16, 1, 0.3, 1);
export const ease = outQuint;

/** clamp-interpolate on seconds */
export const k = (
  t: number,
  input: number[],
  output: number[],
  easing: (n: number) => number = outQuint,
) =>
  interpolate(t, input, output, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });

/** spring-ish overshoot pop 0 -> 1 starting at `at` seconds */
export const pop = (t: number, at: number, dur = 0.35) =>
  interpolate(t, [at, at + dur * 0.6, at + dur], [0, 1.12, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.2, 0.9, 0.3, 1),
  });

/** absolute time in seconds, given the scene's start offset */
export const useAbs = (offsetSec: number) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return frame / fps + offsetSec;
};

/** Whip-pan wrapper: scene slides in from below and out to the top with motion blur */
export const Whip: React.FC<{
  children: React.ReactNode;
  dur: number; // frames
  first?: boolean;
  last?: boolean;
}> = ({ children, dur, first, last }) => {
  const frame = useCurrentFrame();
  const inY = first
    ? 0
    : interpolate(frame, [0, WHIP], [1920, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.bezier(0.5, 0, 0.2, 1),
      });
  const outY = last
    ? 0
    : interpolate(frame, [dur - WHIP, dur], [0, -1920], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.bezier(0.6, 0, 0.6, 1),
      });
  const moving = (!first && frame < WHIP) || (!last && frame > dur - WHIP);
  return (
    <AbsoluteFill
      style={{
        translate: `0px ${inY + outY}px`,
        filter: moving ? "blur(14px)" : undefined,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/** Slow camera push-in on everything inside */
export const Push: React.FC<{
  children: React.ReactNode;
  t0: number;
  t1: number;
  t: number;
  from?: number;
  to?: number;
  rot?: number;
}> = ({ children, t, t0, t1, from = 1, to = 1.09, rot = 0 }) => (
  <AbsoluteFill
    style={{
      scale: k(t, [t0, t1], [from, to], Easing.linear),
      rotate: `${k(t, [t0, t1], [0, rot], Easing.linear)}deg`,
    }}
  >
    {children}
  </AbsoluteFill>
);

/** Paper / felt surface with a subtle texture */
export const Surface: React.FC<{ color: string; grid?: boolean }> = ({
  color,
  grid,
}) => (
  <AbsoluteFill
    style={{
      background: grid
        ? `linear-gradient(rgba(0,0,0,.07) 2px, transparent 2px) 0 0/90px 90px,
           linear-gradient(90deg, rgba(0,0,0,.07) 2px, transparent 2px) 0 0/90px 90px, ${color}`
        : `radial-gradient(ellipse at 30% 20%, rgba(255,255,255,.18), transparent 60%),
           radial-gradient(ellipse at 80% 90%, rgba(0,0,0,.18), transparent 55%), ${color}`,
    }}
  />
);

/** Film grain + vignette, re-seeded every frame */
export const Grain: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="1080" height="1920" style={{ position: "absolute", opacity: 0.32, mixBlendMode: "overlay" }}>
        <filter id="g">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={frame % 12} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="1080" height="1920" filter="url(#g)" />
      </svg>
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,.45) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

/** Distressed rubber stamp */
export const Stamp: React.FC<{
  text: string;
  color: string;
  t: number;
  at: number;
  x: number;
  y: number;
  rot: number;
  size?: number;
  blend?: "multiply" | "normal";
}> = ({ text, color, t, at, x, y, rot, size = 150, blend = "multiply" }) => {
  if (t < at) return null;
  const s = interpolate(t, [at, at + 0.12], [2.4, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.5, 0, 0.75, 0),
  });
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        translate: "-50% -50%",
        rotate: `${rot}deg`,
        scale: s,
        opacity: k(t, [at, at + 0.06], [0, 0.92]),
        border: `${size * 0.07}px solid ${color}`,
        borderRadius: size * 0.12,
        padding: `${size * 0.02}px ${size * 0.22}px`,
        color,
        fontFamily: HEAVY,
        fontSize: size,
        lineHeight: 1.05,
        letterSpacing: 4,
        filter: "url(#rough)",
        mixBlendMode: blend,
      }}
    >
      {text}
    </div>
  );
};

/** shared SVG filters */
export const Defs: React.FC = () => (
  <svg width="0" height="0" style={{ position: "absolute" }}>
    <filter id="rough">
      <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="3" seed="4" />
      <feDisplacementMap in="SourceGraphic" scale="7" />
    </filter>
  </svg>
);

/** Word-by-word italic serif caption, synced to absolute word times */
export const Caption: React.FC<{
  words: { w: string; at: number; accent?: boolean }[];
  t: number;
  y?: number;
  color?: string;
  size?: number;
}> = ({ words, t, y = 1390, color = "#fff", size = 74 }) => (
  <div
    style={{
      position: "absolute",
      left: 90,
      right: 90,
      top: y,
      textAlign: "center",
      fontFamily: SERIF,
      fontStyle: "italic",
      fontSize: size,
      lineHeight: 1.15,
      color,
      textShadow: color === "#fff" ? "0 4px 18px rgba(0,0,0,.55)" : undefined,
    }}
  >
    {words.filter((w) => t >= w.at).map((w, i) => (
      <span
        key={i}
        style={{
          display: "inline-block",
          marginRight: "0.25em",
          opacity: k(t, [w.at, w.at + 0.12], [0, 1]),
          translate: `0px ${k(t, [w.at, w.at + 0.25], [24, 0])}px`,
          color: w.accent ? C.red : undefined,
        }}
      >
        {w.w}
      </span>
    ))}
  </div>
);

/** Heavy slam headline, line by line */
export const Slam: React.FC<{
  lines: { text: string; at: number; color?: string }[];
  t: number;
  y: number;
  size?: number;
  shadow?: string;
}> = ({ lines, t, y, size = 170, shadow = C.ink }) => (
  <div
    style={{
      position: "absolute",
      left: 60,
      right: 60,
      top: y,
      textAlign: "center",
      fontFamily: HEAVY,
      fontSize: size,
      lineHeight: 0.98,
      textTransform: "uppercase",
    }}
  >
    {lines.map((l, i) => (
      <div
        key={i}
        style={{
          scale: pop(t, l.at, 0.3),
          opacity: t >= l.at ? 1 : 0,
          color: l.color ?? "#fff",
          textShadow: `0 10px 0 ${shadow}, 0 18px 30px rgba(0,0,0,.35)`,
        }}
      >
        {l.text}
      </div>
    ))}
  </div>
);
