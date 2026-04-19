"use client";

import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  useCurrentFrame,
} from "remotion";

// 5s @ 30fps = 150 frames total
// Beats:
//   0-45    Phone A: map + route drawing
//   45-75   Phone A: set return time + "I'm off" button press
//   75-105  Clock ticks past ETA (overdue)
//   105-150 Phone B: SMS arrives with map link

const CLAY = "#D94F2A";
const INK = "#0B0B0B";
const PAPER = "#F5F4EF";
const MUTED = "#8A8680";

const PhoneFrame: React.FC<{
  children: React.ReactNode;
  x: number;
  y: number;
  rotate?: number;
  scale?: number;
}> = ({ children, x, y, rotate = 0, scale = 1 }) => {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      {/* shadow */}
      <rect
        x={-92}
        y={-186}
        width={184}
        height={372}
        rx={30}
        ry={30}
        fill="#000"
        opacity={0.08}
        transform="translate(4 6)"
      />
      {/* case */}
      <rect
        x={-92}
        y={-186}
        width={184}
        height={372}
        rx={30}
        ry={30}
        fill={INK}
      />
      {/* screen */}
      <rect
        x={-82}
        y={-176}
        width={164}
        height={352}
        rx={22}
        ry={22}
        fill={PAPER}
      />
      {/* notch */}
      <rect
        x={-22}
        y={-182}
        width={44}
        height={10}
        rx={5}
        ry={5}
        fill={INK}
      />
      <g clipPath="url(#screen-clip)">{children}</g>
    </g>
  );
};

const ContourMap: React.FC<{ routeProgress: number; pinVisible?: boolean }> = ({
  routeProgress,
  pinVisible = false,
}) => {
  // Route as a polyline path; animate stroke-dashoffset via length
  const pathD =
    "M -55 120 Q -30 60, -10 40 T 20 -20 Q 40 -60, 55 -120";
  const pathLength = 340;
  const dash = pathLength;
  const offset = pathLength * (1 - routeProgress);

  return (
    <g>
      {/* paper bg */}
      <rect x={-82} y={-176} width={164} height={352} fill="#EFE9DC" />
      {/* contour lines */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const r = 30 + i * 22;
        return (
          <ellipse
            key={i}
            cx={10}
            cy={-10}
            rx={r}
            ry={r * 0.72}
            fill="none"
            stroke="#C9BFA8"
            strokeWidth={1}
          />
        );
      })}
      {[0, 1, 2, 3].map((i) => {
        const r = 20 + i * 18;
        return (
          <ellipse
            key={`b-${i}`}
            cx={-40}
            cy={90}
            rx={r}
            ry={r * 0.65}
            fill="none"
            stroke="#C9BFA8"
            strokeWidth={1}
          />
        );
      })}
      {/* grid ref ticks */}
      {[-60, -20, 20, 60].map((gx) => (
        <line
          key={`gx-${gx}`}
          x1={gx}
          x2={gx}
          y1={-170}
          y2={170}
          stroke="#D9D0BA"
          strokeWidth={0.5}
        />
      ))}
      {/* route */}
      <path
        d={pathD}
        fill="none"
        stroke={CLAY}
        strokeWidth={3.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={dash}
        strokeDashoffset={offset}
      />
      {/* start pin */}
      <circle cx={-55} cy={120} r={5} fill={INK} />
      <circle cx={-55} cy={120} r={2} fill={PAPER} />
      {/* end flag (appears when route complete) */}
      {routeProgress > 0.95 && (
        <g transform="translate(55 -120)">
          <line x1={0} y1={0} x2={0} y2={-16} stroke={INK} strokeWidth={1.5} />
          <polygon points="0,-16 14,-12 0,-8" fill={CLAY} />
        </g>
      )}
      {/* last-known pin (for SMS scene) */}
      {pinVisible && (
        <g transform="translate(20 -20)">
          <circle r={10} fill={CLAY} opacity={0.25} />
          <circle r={5} fill={CLAY} />
          <circle r={2} fill={PAPER} />
        </g>
      )}
    </g>
  );
};

const WalkerPhone: React.FC = () => {
  const frame = useCurrentFrame();

  // 0-45: route draw
  const routeProgress = interpolate(frame, [0, 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 45-60: time picker slides up
  const pickerY = interpolate(frame, [45, 60], [200, 110], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 60-75: button press scale
  const btnScale = interpolate(
    frame,
    [60, 66, 72, 75],
    [1, 1, 0.92, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const showPicker = frame >= 45;
  const showButton = frame >= 45;
  const pressed = frame >= 72;

  return (
    <>
      <ContourMap routeProgress={routeProgress} />
      {/* top bar */}
      <rect x={-82} y={-176} width={164} height={28} fill={PAPER} />
      <text
        x={0}
        y={-158}
        textAnchor="middle"
        fontSize={10}
        fontFamily="sans-serif"
        fontWeight={600}
        fill={INK}
      >
        KINDER SCOUT LOOP
      </text>
      {/* status caption */}
      <rect x={-82} y={-148} width={164} height={18} fill={PAPER} opacity={0.9} />
      <text
        x={0}
        y={-135}
        textAnchor="middle"
        fontSize={8}
        fontFamily="sans-serif"
        fill={MUTED}
      >
        {frame < 45 ? "Drawing route..." : "Route set · 12.4 km"}
      </text>

      {/* ETA picker */}
      {showPicker && (
        <g transform={`translate(0 ${pickerY})`}>
          <rect
            x={-72}
            y={-30}
            width={144}
            height={42}
            rx={8}
            fill={PAPER}
            stroke={INK}
            strokeWidth={1}
          />
          <text
            x={-62}
            y={-14}
            fontSize={8}
            fontFamily="sans-serif"
            fill={MUTED}
          >
            BACK BY
          </text>
          <text
            x={-62}
            y={4}
            fontSize={16}
            fontFamily="sans-serif"
            fontWeight={700}
            fill={INK}
          >
            17:30
          </text>
          <text
            x={62}
            y={4}
            textAnchor="end"
            fontSize={8}
            fontFamily="sans-serif"
            fill={MUTED}
          >
            TODAY
          </text>
        </g>
      )}

      {/* Primary CTA */}
      {showButton && (
        <g transform={`translate(0 156) scale(${btnScale})`}>
          <rect
            x={-72}
            y={-16}
            width={144}
            height={32}
            rx={16}
            fill={pressed ? "#B8411F" : CLAY}
          />
          <text
            x={0}
            y={5}
            textAnchor="middle"
            fontSize={12}
            fontFamily="sans-serif"
            fontWeight={700}
            fill={PAPER}
            letterSpacing={1}
          >
            {pressed ? "WALKING…" : "I'M OFF"}
          </text>
        </g>
      )}
    </>
  );
};

const OverdueClock: React.FC = () => {
  const frame = useCurrentFrame();
  // local frame 0..30
  const hand = interpolate(frame, [0, 30], [0, 360 * 1.5]);
  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg width={200} height={200} viewBox="-100 -100 200 200">
        <circle r={80} fill="none" stroke={INK} strokeWidth={3} />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => {
          const a = (i * 30 * Math.PI) / 180;
          const x1 = Math.sin(a) * 72;
          const y1 = -Math.cos(a) * 72;
          const x2 = Math.sin(a) * 80;
          const y2 = -Math.cos(a) * 80;
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={INK}
              strokeWidth={2}
            />
          );
        })}
        <g transform={`rotate(${hand})`}>
          <line x1={0} y1={0} x2={0} y2={-60} stroke={CLAY} strokeWidth={4} strokeLinecap="round" />
        </g>
        <circle r={5} fill={INK} />
      </svg>
      <div
        style={{
          marginTop: 20,
          fontFamily: "sans-serif",
          fontWeight: 700,
          color: CLAY,
          fontSize: 18,
          letterSpacing: 2,
        }}
      >
        17:45 · 15 MIN OVERDUE
      </div>
    </AbsoluteFill>
  );
};

const ContactPhone: React.FC = () => {
  const frame = useCurrentFrame();
  // local frame 0..45
  const bubbleY = interpolate(frame, [0, 12], [260, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bubbleOpacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pinPulse = frame >= 18;

  return (
    <>
      {/* SMS header */}
      <rect x={-82} y={-176} width={164} height={40} fill="#EDE8DB" />
      <text
        x={0}
        y={-158}
        textAnchor="middle"
        fontSize={9}
        fontFamily="sans-serif"
        fill={MUTED}
      >
        PATHKEEPER
      </text>
      <text
        x={0}
        y={-144}
        textAnchor="middle"
        fontSize={11}
        fontFamily="sans-serif"
        fontWeight={700}
        fill={INK}
      >
        +44 7700 900 118
      </text>

      {/* SMS bubble */}
      <g
        transform={`translate(-72 ${-80 + bubbleY})`}
        opacity={bubbleOpacity}
      >
        <rect
          x={0}
          y={0}
          width={150}
          height={86}
          rx={14}
          fill={INK}
        />
        <text
          x={10}
          y={18}
          fontSize={9}
          fontFamily="sans-serif"
          fontWeight={700}
          fill={CLAY}
          letterSpacing={1}
        >
          TOM IS 15 MIN OVERDUE
        </text>
        <text
          x={10}
          y={34}
          fontSize={9}
          fontFamily="sans-serif"
          fill={PAPER}
        >
          Kinder Scout loop.
        </text>
        <text
          x={10}
          y={48}
          fontSize={9}
          fontFamily="sans-serif"
          fill={PAPER}
        >
          Last ping 16:52.
        </text>
        <text
          x={10}
          y={68}
          fontSize={9}
          fontFamily="sans-serif"
          fill={PAPER}
          textDecoration="underline"
        >
          Map → pk.to/t3k9
        </text>
        <text
          x={10}
          y={80}
          fontSize={7}
          fontFamily="sans-serif"
          fill={MUTED}
        >
          Reply SAFE if all ok.
        </text>
      </g>

      {/* Mini map below */}
      <g transform="translate(0 70)">
        <rect x={-72} y={0} width={144} height={96} rx={10} fill="#EFE9DC" />
        {[0, 1, 2, 3].map((i) => {
          const r = 15 + i * 14;
          return (
            <ellipse
              key={i}
              cx={0}
              cy={48}
              rx={r}
              ry={r * 0.65}
              fill="none"
              stroke="#C9BFA8"
              strokeWidth={1}
            />
          );
        })}
        <path
          d="M -55 80 Q -30 55, -10 45 T 15 25"
          fill="none"
          stroke={CLAY}
          strokeWidth={2.5}
          strokeLinecap="round"
        />
        {pinPulse && (
          <g transform="translate(15 25)">
            <circle r={14} fill={CLAY} opacity={0.2}>
              <animate
                attributeName="r"
                values="10;18;10"
                dur="1s"
                repeatCount="indefinite"
              />
            </circle>
            <circle r={5} fill={CLAY} />
            <circle r={2} fill={PAPER} />
          </g>
        )}
      </g>
    </>
  );
};

export const PathKeeperDemo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: PAPER }}>
      <defs>
        <clipPath id="screen-clip">
          <rect x={-82} y={-176} width={164} height={352} rx={22} ry={22} />
        </clipPath>
      </defs>

      <svg
        width="100%"
        height="100%"
        viewBox="-400 -300 800 600"
        preserveAspectRatio="xMidYMid meet"
        style={{ display: "block" }}
      >
        <defs>
          <clipPath id="screen-clip">
            <rect x={-82} y={-176} width={164} height={352} rx={22} ry={22} />
          </clipPath>
        </defs>

        {/* Caption */}
        <text
          x={0}
          y={-260}
          textAnchor="middle"
          fontSize={18}
          fontFamily="sans-serif"
          fontWeight={700}
          fill={INK}
          letterSpacing={2}
        >
          15 SECONDS. ONE TEXT. NO APP FOR THEM.
        </text>

        {/* Scene 1: Walker phone (frames 0-75) */}
        <Sequence from={0} durationInFrames={75}>
          <PhoneFrame x={-170} y={0}>
            <WalkerPhone />
          </PhoneFrame>
          {/* Ghost second phone for continuity */}
          <PhoneFrame x={170} y={0} scale={0.9}>
            <GhostContactPhone armed={false} />
          </PhoneFrame>
        </Sequence>

        {/* Scene 2: Overdue clock transition (75-105) */}
        <Sequence from={75} durationInFrames={30}>
          <PhoneFrame x={-170} y={0} scale={0.9}>
            <WalkerPhoneStatic />
          </PhoneFrame>
          <g transform="translate(170 0)">
            <OverdueBadge />
          </g>
        </Sequence>

        {/* Scene 3: Contact phone SMS (105-150) */}
        <Sequence from={105} durationInFrames={45}>
          <PhoneFrame x={-170} y={0} scale={0.9}>
            <WalkerPhoneStatic />
          </PhoneFrame>
          <PhoneFrame x={170} y={0}>
            <ContactPhone />
          </PhoneFrame>
        </Sequence>

        {/* Arrow between phones */}
        <g opacity={0.5}>
          <line
            x1={-50}
            y1={0}
            x2={50}
            y2={0}
            stroke={INK}
            strokeWidth={1.5}
            strokeDasharray="4 4"
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

const GhostContactPhone: React.FC<{ armed: boolean }> = () => (
  <>
    <rect x={-82} y={-176} width={164} height={352} fill="#EDE8DB" />
    <text
      x={0}
      y={-20}
      textAnchor="middle"
      fontSize={11}
      fontFamily="sans-serif"
      fontWeight={700}
      fill={MUTED}
      letterSpacing={1}
    >
      SAM
    </text>
    <text
      x={0}
      y={0}
      textAnchor="middle"
      fontSize={9}
      fontFamily="sans-serif"
      fill={MUTED}
    >
      (nothing yet)
    </text>
    <text
      x={0}
      y={20}
      textAnchor="middle"
      fontSize={9}
      fontFamily="sans-serif"
      fill={MUTED}
    >
      no app. no signup.
    </text>
  </>
);

const WalkerPhoneStatic: React.FC = () => (
  <>
    <ContourMap routeProgress={1} pinVisible={true} />
    <rect x={-82} y={-176} width={164} height={28} fill={PAPER} />
    <text
      x={0}
      y={-158}
      textAnchor="middle"
      fontSize={10}
      fontFamily="sans-serif"
      fontWeight={600}
      fill={INK}
    >
      KINDER SCOUT LOOP
    </text>
    <g transform={`translate(0 156)`}>
      <rect x={-72} y={-16} width={144} height={32} rx={16} fill={INK} />
      <text
        x={0}
        y={5}
        textAnchor="middle"
        fontSize={11}
        fontFamily="sans-serif"
        fontWeight={700}
        fill={PAPER}
        letterSpacing={1}
      >
        NO CHECK-IN
      </text>
    </g>
  </>
);

const OverdueBadge: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = interpolate(frame, [0, 15, 30], [1, 1.08, 1]);
  return (
    <g transform={`scale(${pulse})`}>
      <circle r={90} fill="none" stroke={CLAY} strokeWidth={3} opacity={0.4} />
      <circle r={70} fill={PAPER} stroke={CLAY} strokeWidth={3} />
      <text
        x={0}
        y={-10}
        textAnchor="middle"
        fontSize={12}
        fontFamily="sans-serif"
        fontWeight={700}
        fill={CLAY}
        letterSpacing={1}
      >
        OVERDUE
      </text>
      <text
        x={0}
        y={10}
        textAnchor="middle"
        fontSize={22}
        fontFamily="sans-serif"
        fontWeight={800}
        fill={INK}
      >
        17:45
      </text>
      <text
        x={0}
        y={28}
        textAnchor="middle"
        fontSize={8}
        fontFamily="sans-serif"
        fill={MUTED}
      >
        ETA was 17:30
      </text>
    </g>
  );
};

export default PathKeeperDemo;
