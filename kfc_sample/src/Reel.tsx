import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { Defs, FPS, Grain, WHIP, Whip } from "./kit";
import { Hook, Moral, Rejections, Road, Sale, Turn, Vault, Year, Yes } from "./scenes";

// scene boundaries in seconds, cut on the voiceover's word timings
const SCENES: { name: string; start: number; end: number; C: React.FC<{ off: number }> }[] = [
  { name: "Hook", start: 0, end: 4.3, C: Hook },
  { name: "1952", start: 4.3, end: 11.45, C: Year },
  { name: "Town to town", start: 11.45, end: 14.95, C: Road },
  { name: "Rejections", start: 14.95, end: 18.8, C: Rejections },
  { name: "Turn", start: 18.8, end: 20.35, C: Turn },
  { name: "Yes", start: 20.35, end: 23.35, C: Yes },
  { name: "Sale", start: 23.35, end: 27.48, C: Sale },
  { name: "Vault", start: 27.48, end: 30.98, C: Vault },
  { name: "Moral", start: 30.98, end: 36.5, C: Moral },
];
export const DURATION = Math.round(36.5 * FPS);

const IMPACTS = [1.44, 4.64, 7.24, 9.92, 15.92, 16.72, 17.92, 18.88, 19.8, 21.52, 22.62, 25.84, 30.0, 33.44, 34.24];

export const Reel: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Defs />
    {SCENES.map((s, i) => {
      const first = i === 0;
      const last = i === SCENES.length - 1;
      const from = Math.max(0, Math.round(s.start * FPS) - (first ? 0 : WHIP / 2));
      const to = last ? DURATION : Math.round(s.end * FPS) + WHIP / 2;
      const dur = to - from;
      return (
        <Sequence key={s.name} name={s.name} from={from} durationInFrames={dur}>
          <Whip dur={dur} first={first} last={last}>
            <s.C off={from / FPS} />
          </Whip>
        </Sequence>
      );
    })}
    <Grain />
    <Audio src={staticFile("vo.mp3")} />
    <Audio src={staticFile("bed.wav")} volume={0.55} />
    {SCENES.slice(1).map((s) => (
      <Sequence key={"w" + s.name} from={Math.round(s.start * FPS) - 7} durationInFrames={15} layout="none">
        <Audio src={staticFile("whoosh.wav")} volume={0.6} />
      </Sequence>
    ))}
    {IMPACTS.map((at) => (
      <Sequence key={"i" + at} from={Math.round(at * FPS)} durationInFrames={12} layout="none">
        <Audio src={staticFile("stamp.wav")} volume={0.5} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
