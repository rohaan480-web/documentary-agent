import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import {
  C,
  Caption,
  HEAVY,
  Push,
  SERIF,
  Slam,
  Stamp,
  Surface,
  k,
  pop,
  useAbs,
} from "./kit";

type P = { off: number };

/* ---------- 1. HOOK: "Legend says he was told no 1,009 times." 0 – 4.3s ---------- */
export const Hook: React.FC<P> = ({ off }) => {
  const t = useAbs(off);
  const n = Math.round(t < 1.7 ? k(t, [0, 1.7], [1, 37], Easing.linear) : k(t, [1.7, 3.2], [37, 1009], Easing.bezier(0.3, 0, 0.2, 1)));
  const stamps = [
    { at: 0.05, x: 300, y: 520, r: -14 },
    { at: 1.44, x: 800, y: 1520, r: 12 },
    { at: 2.2, x: 790, y: 470, r: 11 },
    { at: 2.6, x: 250, y: 1560, r: 8 },
    { at: 2.9, x: 820, y: 1500, r: -9 },
    { at: 3.15, x: 560, y: 380, r: 4 },
    { at: 3.35, x: 860, y: 1690, r: 16 },
  ];
  return (
    <AbsoluteFill>
      <Surface color={C.cream} />
      <Push t={t} t0={0} t1={4.4} from={1.12} to={1.0}>
        {stamps.map((s, i) => (
          <Stamp key={i} text="NO" color={C.red} t={t} at={s.at} x={s.x} y={s.y} rot={s.r} size={i === 0 ? 170 : 120} />
        ))}
        <div
          style={{
            position: "absolute",
            top: 700,
            width: "100%",
            textAlign: "center",
            fontFamily: HEAVY,
            fontSize: 330,
            color: C.ink,
            letterSpacing: 6,
            scale: t < 1.7 ? pop(t, 0, 0.35) : pop(t, 1.7, 0.3),
            textShadow: `0 12px 0 ${C.red}`,
          }}
        >
          {n.toLocaleString("en-US")}
        </div>
        <Caption
          t={t}
          color={C.ink}
          y={1230}
          words={[
            { w: "legend", at: 0 },
            { w: "says", at: 0.48 },
            { w: "he", at: 0.8 },
            { w: "was", at: 0.96 },
            { w: "told", at: 1.12 },
            { w: "no", at: 1.44, accent: true },
            { w: "times.", at: 3.28 },
          ]}
        />
      </Push>
    </AbsoluteFill>
  );
};

/* ---------- 2. 1952 / age 62 / pressure cooker / secret recipe  4.3 – 11.45s ---------- */
const Cooker: React.FC<{ t: number; at: number }> = ({ t, at }) => (
  <svg
    width="430"
    height="430"
    viewBox="0 0 200 200"
    style={{
      position: "absolute",
      left: 70,
      top: 980,
      scale: pop(t, at, 0.4),
      rotate: `${k(t, [at, at + 0.5], [-25, -6])}deg`,
      filter: "drop-shadow(0 30px 25px rgba(0,0,0,.45))",
    }}
  >
    <rect x="30" y="80" width="140" height="95" rx="18" fill="#b9b2a4" stroke={C.ink} strokeWidth="5" />
    <rect x="30" y="118" width="140" height="10" fill="#9a9384" />
    <path d="M20 82 Q100 30 180 82 Z" fill="#cfc8b9" stroke={C.ink} strokeWidth="5" />
    <rect x="150" y="55" width="48" height="12" rx="6" fill={C.ink} transform="rotate(-18 150 60)" />
    <circle cx="100" cy="50" r="13" fill="#fff" stroke={C.ink} strokeWidth="5" />
    <line x1="100" y1="50" x2="108" y2="43" stroke={C.red} strokeWidth="4" />
    <rect x="94" y="25" width="12" height="12" fill={C.ink} />
  </svg>
);

const RecipeCard: React.FC<{ t: number; at: number }> = ({ t, at }) => (
  <div
    style={{
      position: "absolute",
      left: 470,
      top: 1010,
      width: 520,
      height: 360,
      background: "#fbf6e8",
      borderRadius: 10,
      boxShadow: "0 30px 40px rgba(0,0,0,.45)",
      rotate: `${k(t, [at, at + 0.5], [18, 5])}deg`,
      translate: `${k(t, [at, at + 0.5], [500, 0])}px 0px`,
      padding: "34px 40px",
      backgroundImage:
        "repeating-linear-gradient(#fbf6e8 0 52px, #9cc0d8 52px 54px)",
      fontFamily: SERIF,
      fontStyle: "italic",
      color: C.ink,
    }}
  >
    <div style={{ fontSize: 58, borderBottom: `3px solid ${C.red}`, paddingBottom: 6 }}>Recipe No. 1</div>
    <div style={{ fontSize: 46, marginTop: 18, lineHeight: 1.1 }}>11 herbs &amp; spices</div>
    <div style={{ fontSize: 46, lineHeight: 1.1, filter: "blur(9px)" }}>salt, pepper, ███ ███</div>
    <Stamp text="SECRET" color={C.red} t={t} at={9.92} x={300} y={230} rot={-12} size={92} />
  </div>
);

export const Year: React.FC<P> = ({ off }) => {
  const t = useAbs(off);
  return (
    <AbsoluteFill>
      <Surface color="#a2875e" />
      <Push t={t} t0={4.3} t1={11.5} from={1.0} to={1.1} rot={-1.5}>
        {/* polaroid with the year */}
        <div
          style={{
            position: "absolute",
            left: 170,
            top: 230,
            width: 740,
            height: 640,
            background: "#f8f4ea",
            padding: "36px 36px 120px",
            boxShadow: "0 35px 45px rgba(0,0,0,.45)",
            rotate: `${k(t, [4.4, 5], [-20, -4])}deg`,
            scale: pop(t, 4.4, 0.45),
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              background: "linear-gradient(160deg,#3a3329,#14110d)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: HEAVY,
              fontSize: 250,
              color: C.cream,
              letterSpacing: 8,
            }}
          >
            {t > 4.64 ? "1952" : ""}
          </div>
          <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 58, textAlign: "center", marginTop: 18, color: C.ink, opacity: k(t, [6.04, 6.3], [0, 1]) }}>
            Harland Sanders
          </div>
        </div>
        {/* age badge */}
        <div
          style={{
            position: "absolute",
            left: 720,
            top: 760,
            width: 260,
            height: 260,
            borderRadius: "50%",
            background: C.red,
            color: "#fff",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: HEAVY,
            fontSize: 130,
            lineHeight: 0.9,
            rotate: "10deg",
            scale: pop(t, 7.24, 0.35),
            boxShadow: "0 18px 28px rgba(0,0,0,.4)",
          }}
        >
          62
          <span style={{ fontFamily: SERIF, fontSize: 40 }}>years old</span>
        </div>
        <Cooker t={t} at={8.8} />
        {t > 9.7 ? <RecipeCard t={t} at={9.8} /> : null}
      </Push>
      <Caption
        t={t}
        y={1560}
        words={[
          { w: "a", at: 8.68 },
          { w: "pressure", at: 8.8 },
          { w: "cooker", at: 9.12 },
          { w: "&", at: 9.6 },
          { w: "a", at: 9.76 },
          { w: "secret", at: 9.92, accent: true },
          { w: "recipe", at: 10.64 },
        ]}
      />
    </AbsoluteFill>
  );
};

/* ---------- 3. Town to town  11.45 – 14.95s ---------- */
export const Road: React.FC<P> = ({ off }) => {
  const t = useAbs(off);
  const draw = k(t, [11.6, 14.6], [1, 0], Easing.bezier(0.4, 0, 0.3, 1));
  const towns = [
    { n: "Corbin", x: 180, y: 1450, at: 11.8 },
    { n: "Louisville", x: 760, y: 1210, at: 12.3 },
    { n: "Columbus", x: 300, y: 860, at: 12.75 },
    { n: "Salt Lake City", x: 720, y: 520, at: 13.3 },
    { n: "Denver", x: 330, y: 300, at: 13.9 },
  ];
  // car follows the dash progress
  const p = 1 - draw;
  const seg = Math.min(towns.length - 2, Math.floor(p * (towns.length - 1)));
  const lp = p * (towns.length - 1) - seg;
  const cx = towns[seg].x + (towns[seg + 1].x - towns[seg].x) * lp;
  const cy = towns[seg].y + (towns[seg + 1].y - towns[seg].y) * lp;
  const d = `M${towns.map((w) => `${w.x} ${w.y}`).join(" L")}`;
  return (
    <AbsoluteFill>
      <Surface color="#e4d9bd" grid />
      <Push t={t} t0={11.4} t1={15} from={1.15} to={1.0} rot={2}>
        <svg width="1080" height="1920" style={{ position: "absolute" }}>
          <path d={d} fill="none" stroke={C.ink} strokeWidth="6" strokeDasharray="14 18" opacity={0.3} />
          <path d={d} fill="none" stroke={C.red} strokeWidth="10" strokeLinecap="round" pathLength={1} style={{ strokeDasharray: 1, strokeDashoffset: draw }} />
        </svg>
        {towns.map((w, i) => (
          <div key={i} style={{ position: "absolute", left: w.x, top: w.y, translate: "-50% -100%", scale: pop(t, w.at, 0.3), opacity: t > w.at ? 1 : 0, textAlign: "center" }}>
            <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 52, color: C.ink, background: "#fbf6e8", padding: "4px 18px", boxShadow: "0 8px 14px rgba(0,0,0,.25)", whiteSpace: "nowrap" }}>{w.n}</div>
            <div style={{ width: 34, height: 34, borderRadius: "50%", background: C.red, border: `6px solid ${C.ink}`, margin: "10px auto 0" }} />
          </div>
        ))}
        {/* car */}
        <div style={{ position: "absolute", left: cx, top: cy, translate: "-50% -50%", fontSize: 0 }}>
          <svg width="150" height="80" viewBox="0 0 150 80">
            <path d="M10 50 Q14 30 40 28 L58 12 L100 12 L120 30 Q142 32 142 50 L142 58 L10 58 Z" fill={C.ink} />
            <circle cx="38" cy="60" r="13" fill="#333" stroke="#ddd" strokeWidth="4" />
            <circle cx="114" cy="60" r="13" fill="#333" stroke="#ddd" strokeWidth="4" />
            <rect x="64" y="17" width="30" height="13" fill="#cfd8dc" />
          </svg>
        </div>
      </Push>
      <Caption
        t={t}
        y={1600}
        color={C.ink}
        words={[
          { w: "town", at: 12.24 },
          { w: "to", at: 12.56 },
          { w: "town", at: 12.72 },
        ]}
      />
    </AbsoluteFill>
  );
};

/* ---------- 4. "Most of them said no. Again. And again."  14.95 – 18.8s ---------- */
export const Rejections: React.FC<P> = ({ off }) => {
  const t = useAbs(off);
  const stamps: { at: number; x: number; y: number; r: number }[] = [];
  // burst of stamps: one at "no", a flurry at each "again"
  const seeds = [15.92, 16.72, 16.85, 16.98, 17.1, 17.92, 18.0, 18.08, 18.16, 18.24, 18.32, 18.4];
  seeds.forEach((at, i) => {
    stamps.push({
      at,
      x: 160 + ((i * 397) % 780),
      y: 300 + ((i * 613) % 1300),
      r: ((i * 37) % 40) - 20,
    });
  });
  const shake = (at: number) => (t > at && t < at + 0.15 ? Math.sin(t * 160) * 14 : 0);
  const dx = shake(16.72) + shake(17.92);
  return (
    <AbsoluteFill style={{ translate: `${dx}px ${-dx * 0.6}px` }}>
      <Surface color={C.paper} />
      <Push t={t} t0={14.9} t1={18.9} from={1.0} to={1.14}>
        {/* application letters */}
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 130 + i * 70,
              top: 330 + i * 80,
              width: 700,
              height: 900,
              background: "#fbf8ef",
              boxShadow: "0 25px 35px rgba(0,0,0,.3)",
              rotate: `${(i - 1) * 7}deg`,
              padding: 60,
              fontFamily: SERIF,
              fontStyle: "italic",
              fontSize: 46,
              color: "#555",
              lineHeight: 1.5,
            }}
          >
            Dear Sir,
            <br />I would like to cook my chicken for your restaurant…
            <div style={{ marginTop: 30, height: 14, background: "#ddd", width: "80%" }} />
            <div style={{ marginTop: 26, height: 14, background: "#ddd", width: "70%" }} />
            <div style={{ marginTop: 26, height: 14, background: "#ddd", width: "85%" }} />
          </div>
        ))}
        {stamps.map((s, i) => (
          <Stamp key={i} text="NO" color={C.red} t={t} at={s.at} x={s.x} y={s.y} rot={s.r} size={i === 0 ? 200 : 130} />
        ))}
      </Push>
      <Slam
        t={t}
        y={1450}
        size={150}
        lines={[
          { text: "AGAIN.", at: 16.72, color: C.red },
          { text: "AND AGAIN.", at: 17.68, color: C.ink },
        ]}
        shadow="rgba(0,0,0,.15)"
      />
      {/* glitch flash frames */}
      {(t > 16.72 && t < 16.79) || (t > 17.92 && t < 17.99) ? (
        <AbsoluteFill style={{ background: C.ink, mixBlendMode: "difference" }} />
      ) : null}
    </AbsoluteFill>
  );
};

/* ---------- 5. TURN: "But he didn't stop."  18.8 – 20.35s ---------- */
export const Turn: React.FC<P> = ({ off }) => {
  const t = useAbs(off);
  return (
    <AbsoluteFill style={{ background: C.ink }}>
      <Slam
        t={t}
        y={640}
        size={210}
        shadow={C.red}
        lines={[
          { text: "BUT HE", at: 18.88 },
          { text: "DIDN'T", at: 19.36 },
          { text: "STOP.", at: 19.8, color: C.mustard },
        ]}
      />
    </AbsoluteFill>
  );
};

/* ---------- 6. "One restaurant said yes. Then another."  20.35 – 23.35s ---------- */
const Diner: React.FC<{ t: number; at: number; x: number; y: number; r: number; name: string }> = ({ t, at, x, y, r, name }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width: 430,
      height: 330,
      translate: "-50% -50%",
      rotate: `${r}deg`,
      scale: pop(t, at, 0.35),
      opacity: t > at ? 1 : 0,
      background: "#fbf3df",
      border: "14px solid #fff",
      boxShadow: "0 25px 35px rgba(0,0,0,.45)",
    }}
  >
    <div style={{ height: 70, background: `repeating-linear-gradient(90deg, ${C.red} 0 40px, #fff 40px 80px)` }} />
    <div style={{ fontFamily: HEAVY, fontSize: 64, textAlign: "center", color: C.ink, marginTop: 30 }}>{name}</div>
    <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 40, textAlign: "center", color: "#6b5b45" }}>restaurant</div>
  </div>
);

export const Yes: React.FC<P> = ({ off }) => {
  const t = useAbs(off);
  return (
    <AbsoluteFill>
      <Surface color={C.felt} />
      <Push t={t} t0={20.3} t1={23.4} from={1.08} to={1.0} rot={-1}>
        <Diner t={t} at={20.5} x={540} y={620} r={-6} name="HARMAN'S" />
        <Stamp text="YES" color={C.green} t={t} at={21.52} x={600} y={790} rot={-10} size={150} />
        <Diner t={t} at={22.32} x={300} y={1180} r={8} name="CAFÉ 12" />
        <Diner t={t} at={22.56} x={790} y={1260} r={-9} name="ROADSIDE" />
        <Stamp text="YES" color={C.green} t={t} at={22.62} x={330} y={1330} rot={9} size={105} />
        <Stamp text="YES" color={C.green} t={t} at={22.9} x={820} y={1410} rot={-12} size={105} />
      </Push>
      <Caption
        t={t}
        y={1560}
        words={[
          { w: "one", at: 20.48 },
          { w: "said", at: 21.32 },
          { w: "yes.", at: 21.52 },
          { w: "then", at: 22.32 },
          { w: "another.", at: 22.56 },
        ]}
      />
    </AbsoluteFill>
  );
};

/* ---------- 7. "Twelve years later... two million dollars."  23.35 – 27.48s ---------- */
export const Sale: React.FC<P> = ({ off }) => {
  const t = useAbs(off);
  const year = Math.round(k(t, [23.45, 24.5], [1952, 1964], Easing.bezier(0.4, 0, 0.2, 1)));
  return (
    <AbsoluteFill>
      <Surface color={C.mustard} />
      <Push t={t} t0={23.3} t1={27.5} from={1.0} to={1.08}>
        {/* calendar */}
        <div
          style={{
            position: "absolute",
            left: 290,
            top: 250,
            width: 500,
            height: 520,
            background: "#fff",
            borderRadius: 16,
            boxShadow: "0 30px 40px rgba(0,0,0,.35)",
            rotate: "-5deg",
            overflow: "hidden",
            scale: pop(t, 23.4, 0.35),
          }}
        >
          <div style={{ height: 120, background: C.red, color: "#fff", fontFamily: SERIF, fontStyle: "italic", fontSize: 64, textAlign: "center", lineHeight: "120px" }}>twelve years later</div>
          <div style={{ fontFamily: HEAVY, fontSize: 230, textAlign: "center", color: C.ink, lineHeight: "380px", translate: `0px ${(year % 1) * 10}px` }}>{year}</div>
        </div>
        {/* cheque */}
        <div
          style={{
            position: "absolute",
            left: 70,
            top: 930,
            width: 940,
            height: 420,
            background: "linear-gradient(135deg,#e9f2e4,#cfe3c8)",
            borderRadius: 12,
            boxShadow: "0 35px 45px rgba(0,0,0,.4)",
            rotate: `${k(t, [24.84, 25.4], [14, 3])}deg`,
            translate: `${k(t, [24.84, 25.4], [1200, 0])}px 0px`,
            padding: "40px 50px",
            fontFamily: SERIF,
            fontStyle: "italic",
            color: "#244a2f",
          }}
        >
          <div style={{ fontSize: 40, opacity: 0.8 }}>Pay to the order of</div>
          <div style={{ fontSize: 74, borderBottom: "3px solid #244a2f", paddingBottom: 6 }}>Harland Sanders</div>
          <div
            style={{
              marginTop: 40,
              fontFamily: HEAVY,
              fontStyle: "normal",
              fontSize: 150,
              color: C.ink,
              scale: pop(t, 25.84, 0.35),
              opacity: t > 25.84 ? 1 : 0,
              textAlign: "right",
            }}
          >
            $2,000,000
          </div>
        </div>
      </Push>
      <Caption
        t={t}
        y={1500}
        color={C.ink}
        words={[
          { w: "he", at: 24.6 },
          { w: "sold", at: 24.84 },
          { w: "the", at: 25 },
          { w: "company", at: 25.12 },
        ]}
      />
    </AbsoluteFill>
  );
};

/* ---------- 8. Vault  27.48 – 30.98s ---------- */
export const Vault: React.FC<P> = ({ off }) => {
  const t = useAbs(off);
  const spin = k(t, [27.6, 30.2], [0, 270], Easing.bezier(0.6, 0, 0.3, 1));
  const close = k(t, [29.5, 30.1], [0, 1], Easing.bezier(0.7, 0, 0.3, 1));
  return (
    <AbsoluteFill>
      <Surface color="#2b2a28" />
      <Push t={t} t0={27.4} t1={31} from={1.2} to={1.0}>
        <svg width="860" height="860" viewBox="0 0 200 200" style={{ position: "absolute", left: 110, top: 380, filter: "drop-shadow(0 40px 40px rgba(0,0,0,.6))" }}>
          <circle cx="100" cy="100" r="96" fill="#5d5a54" stroke="#1b1a18" strokeWidth="4" />
          <circle cx="100" cy="100" r="80" fill="#8a857b" stroke="#3a3833" strokeWidth="3" />
          {Array.from({ length: 24 }).map((_, i) => (
            <circle key={i} cx={100 + 88 * Math.cos((i / 24) * 2 * Math.PI)} cy={100 + 88 * Math.sin((i / 24) * 2 * Math.PI)} r="2.6" fill="#2b2a28" />
          ))}
          <g transform={`rotate(${spin} 100 100)`}>
            <circle cx="100" cy="100" r="22" fill="#c9c2b2" stroke="#3a3833" strokeWidth="3" />
            {[0, 60, 120, 180, 240, 300].map((a) => (
              <g key={a} transform={`rotate(${a} 100 100)`}>
                <rect x="97" y="38" width="6" height="40" rx="3" fill="#c9c2b2" stroke="#3a3833" strokeWidth="1.5" />
                <circle cx="100" cy="36" r="6" fill={C.red} />
              </g>
            ))}
          </g>
        </svg>
        {/* the recipe card sliding inside */}
        <div
          style={{
            position: "absolute",
            left: 340,
            top: 1280,
            width: 400,
            height: 250,
            background: "#fbf6e8",
            borderRadius: 8,
            rotate: "-4deg",
            boxShadow: "0 20px 30px rgba(0,0,0,.5)",
            translate: `0px ${-close * 700}px`,
            scale: 1 - close * 0.6,
            opacity: 1 - close,
            fontFamily: SERIF,
            fontStyle: "italic",
            fontSize: 48,
            color: C.ink,
            padding: 30,
          }}
        >
          Recipe No. 1
        </div>
      </Push>
      <Stamp text="LOCKED" color={C.mustard} t={t} at={30.0} x={540} y={1480} rot={-6} size={140} blend="normal" />
      <Caption
        t={t}
        y={220}
        words={[
          { w: "still", at: 29.28 },
          { w: "locked", at: 29.52 },
          { w: "in", at: 29.8 },
          { w: "a", at: 29.92 },
          { w: "vault.", at: 30.0 },
        ]}
      />
    </AbsoluteFill>
  );
};

/* ---------- 9. Moral  30.98 – 36.5s ---------- */
export const Moral: React.FC<P> = ({ off }) => {
  const t = useAbs(off);
  const fade = k(t, [35.6, 36.5], [0, 1], Easing.linear);
  return (
    <AbsoluteFill>
      <Surface color={C.cream} />
      <Push t={t} t0={30.9} t1={36.5} from={1.0} to={1.06}>
        <Caption
          t={t}
          y={560}
          color={C.ink}
          size={84}
          words={[
            { w: "sometimes", at: 31.12 },
            { w: "the", at: 31.52 },
            { w: "secret", at: 31.68 },
            { w: "isn't", at: 32.16 },
            { w: "the", at: 32.44 },
            { w: "recipe.", at: 32.76 },
          ]}
        />
        <Slam
          t={t}
          y={860}
          size={190}
          shadow={C.ink}
          lines={[
            { text: "IT'S REFUSING", at: 33.44, color: C.ink },
            { text: "TO QUIT.", at: 34.24, color: C.red },
          ]}
        />
        <div
          style={{
            position: "absolute",
            left: 340,
            right: 340,
            top: 1290,
            height: 10,
            background: C.red,
            scale: `${interpolate(t, [34.4, 35.0], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1) })} 1`,
          }}
        />
      </Push>
      <AbsoluteFill style={{ background: "#000", opacity: fade }} />
    </AbsoluteFill>
  );
};
