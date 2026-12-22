import { memo, useId, type CSSProperties } from "react";
import type { Equipment } from "@/content/site";
import { LiftIllustration, travel } from "./LiftIllustration";
import { Box, Crate } from "./LiftSolids";

const line = "#abc8e2";
const dim = "#6b89a5";
const amber = "#ffb31c";
const deep = "#102235";
const Shaft = memo(LiftIllustration);
const tableTravel = 188;

const Cargo = memo(function Cargo() {
  return (
    <>
      <Box x={0} y={0} w={144} h={11} depth={53} face="#587c99">
        <path d="M9 5h55m16 0h55" stroke={deep} strokeWidth="5" />
      </Box>
      <g stroke="#ffd078">
        <Crate x={8} y={-11} w={64} h={51} depth={45} />
        <Crate x={73} y={1} w={65} h={51} depth={45} />
        <Crate x={38} y={-57} w={68} h={48} depth={43} />
      </g>
    </>
  );
});

// Фасад за открытой платформой. Оба проёма совпадают с её остановками.
const Facade = memo(function Facade() {
  return (
    <>
      <Box x={90} y={431} w={275} depth={135} h={12} top="#294863" />
      <Box x={165} y={391} w={300} h={362} depth={34} face="#243f58" side="#182f47"
        flank={<path d="M1 4h32M1 45h32M1 86h32M1 127h32M1 168h32M1 209h32M1 250h32M1 291h32M1 332h32" stroke={dim} />}>
        {Array.from({ length: 10 }, (_, i) =>
          <path key={i} d={`M0 ${13+36*i}h300m0 4H0`} stroke={dim} strokeWidth="1" />)}
        {[78,239].map(y => (
          <g transform={`translate(71 ${y})`} key={y}>
            <rect x="-7" y="-8" width="154" height="131" fill="#466483" />
            <rect width="140" height="123" fill="#091929" />
            <path d="M0 123 31 107V0H0ZM140 123l-31-16V0h31Z" fill="#1e3348" stroke={dim} />
            <path d="M0 123l31-16h78l31 16Z" fill="#334e67" stroke={dim} />
            <path d="M0 0h140v15H0ZM0 5h140M0 10h140" fill="#45627d" />
            <path d="M0 123h140" stroke={amber} strokeWidth="4" />
          </g>
        ))}
      </Box>
      <Box x={161} y={37} w={308} h={10} depth={42} />
      {[204,397].map((x,i) => (
        <g transform={`translate(${x} ${i*34.74})`} key={x}>
          <Box x={0} y={400} w={13} h={355} depth={18} />
          <path d="M5 46v353" strokeWidth="2.5" />
          {[56,131,207,285,367].map(y => (
            <g key={y} transform={`translate(0 ${y})`}>
              <path d="M-5 0H17v10H-5Z" fill="#385774" />
              <circle cx="6" cy="5" r="2" fill={line} />
            </g>
          ))}
        </g>
      ))}
      <Box x={195} y={57} w={222} h={11} depth={25} />
      <Box x={273} y={58} w={62} h={34} depth={22} face="#385774">
        <path d="M6 4v26M12 4v26M18 4v26M24 4v26M30 4v26" />
        <circle cx="46" cy="17" r="13" fill={deep} />
        <circle cx="46" cy="17" r="6" fill={amber} />
      </Box>
      <Box x={426} y={286} w={26} h={46} depth={10}>
        <path d="M6 17l7-9 7 9ZM6 28l7 9 7-9Z" fill={amber} stroke="none" />
      </Box>
    </>
  );
});

const WallPlatform = memo(function WallPlatform({ stripe }: { stripe: string }) {
  return (
    <>
      <Box x={197} y={391} w={199} h={98} depth={13} face="#1e364c">
        <path d="M5 4H194V92H5ZM5 4l189 88M5 92 194 4" stroke={dim} strokeWidth="3" />
      </Box>
      <Box x={105} y={416} w={210} h={14} depth={101} face={stripe} top="#43617c" side="#68431f"
        flank={<path d="M4 7h94" stroke={amber} strokeWidth="4" />} />
      <path d="M107 402v-58l92-33v57M107 373l92-33" strokeWidth="4" />
      <g transform="translate(137 401)"><Cargo /></g>
      <path d="M313 438v-63l94-34v63M313 406l94-34M361 359v62" stroke={deep} strokeWidth="8" />
      <path d="M313 438v-63l94-34v63M313 406l94-34M361 359v62" strokeWidth="4" />
      <path d="M313 375l94-34" stroke={amber} strokeWidth="5" />
      <path d="M396 317l14-5v28l-14 5ZM396 389l14-5v15l-14 5Z" fill="#486886" />
    </>
  );
});

function Wall({ rise, stripe }: { rise: number; stripe: string }) {
  return (
    <>
      <Facade />
      <path d={`M309 78V${308-rise}M320 80V${310-rise}`} strokeWidth="2.5" />
      <g transform={`translate(0 ${-rise})`}><WallPlatform stripe={stripe} /></g>
    </>
  );
}

function Pin({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="8" fill={deep} />
      <circle r="4" fill="#d4e4f2" stroke="none" />
    </g>
  );
}

// Две пары рычагов постоянной длины. Левые шарниры неподвижны по X,
// правые катятся по направляющим при изменении высоты каждой ступени.
function Scissors({ h, span, front }: { h: number; span: number; front?: boolean }) {
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {[0,1].map(i => (
        <g key={i} transform={`translate(0 ${-h*i})`}>
          {[`M0 0L${span} ${-h}`, `M0 ${-h}L${span} 0`].map((d,j) => (
            <g key={j}>
              <path d={d} stroke={front ? line : dim} strokeWidth="19" />
              <path d={d} stroke={front ? (j ? "#527493" : "#345472") : "#203c57"} strokeWidth="16" />
              <path d={d} stroke={front ? line : dim} opacity=".7" strokeWidth="1.5" />
            </g>
          ))}
          <Pin x={0} y={0} />
          <Pin x={span} y={0} />
          <Pin x={span/2} y={-h/2} />
        </g>
      ))}
      <Pin x={0} y={-2*h} />
      <Pin x={span} y={-2*h} />
    </g>
  );
}

function Ram({ h, span }: { h: number; span: number }) {
  // От пальца основания до точки на верхнем рычаге. Гильза сохраняет длину.
  const dx = span * .68 - 8;
  const dy = -h * 1.68;
  const length = Math.hypot(dx, dy);
  return (
    <g transform={`translate(8 0) rotate(${Math.atan2(dy,dx)*180/Math.PI})`}>
      <rect x="95" y="-5" width={length-95} height="10" fill="#d5e8ff" stroke={deep} />
      <rect x="5" y="-11" width="113" height="22" rx="3" fill="#b46b16" stroke={amber} />
      <path d="M8 -5H114" stroke="#ffca58" strokeWidth="4" />
      <path d="M13 -12v24M110 -12v24" stroke={deep} strokeWidth="6" />
      <Pin x={0} y={0} />
      <Pin x={length} y={0} />
    </g>
  );
}

const Table = memo(function Table({ stripe }: { stripe: string }) {
  return (
    <>
      <Box x={99} y={413} w={259} h={17} depth={105} face={stripe} top="#466581" side="#825020"
        flank={<path d="M5 8h95" stroke={amber} strokeWidth="5" />} />
      <Box x={109} y={421} w={239} h={8} depth={10} />
      <g transform="translate(170 401) scale(1.13)"><Cargo /></g>
    </>
  );
});

function Hydraulic({ progress, stripe }: { progress: number; stripe: string }) {
  const h = 30 + progress * tableTravel / 2;
  const span = Math.sqrt(220**2 - h**2);
  return (
    <>
      <Box x={96} y={428} w={265} h={14} depth={109} top="#28455f" />
      <Box x={109} y={419} w={239} h={8} depth={10} />
      <g transform="translate(202 385) matrix(1 .18 0 1 0 0)" stroke={dim}>
        <Scissors h={h} span={span} />
      </g>
      <path d={`M118 ${414-h}l84-30M${118+span} ${414-h+span*.18}l84-30`} strokeWidth="6" />
      <g transform="translate(118 414) matrix(1 .18 0 1 0 0)">
        <Scissors h={h} span={span} front />
        <Ram h={h} span={span} />
      </g>
      <g transform={`translate(0 ${-2*h})`}><Table stripe={stripe} /></g>
    </>
  );
}

const ConstructionLines = memo(function ConstructionLines() {
  return (
    <g stroke={dim} opacity=".6" strokeWidth="1.1">
      <path d="M20 421l327-118M73 461l377-136M183 478l345-125M28 393l453 82M41 356l497 89" />
      <path d="M19 93l509 92M19 230l509 92M110 46v386M463 84v351M270 25v432M50 326l482-174" strokeDasharray="6 8" />
      <path d="M61 429l141-51 284 51-141 48Z" fill="#081727" stroke="none" />
    </g>
  );
});

export function EquipmentDrawing({ item, progress }: { item: Equipment; progress: number }) {
  const id = useId();
  const stripe = `url(#${id})`;
  const rise = travel * progress;
  const hydraulic = item.kind === "hydraulic";
  const floor = hydraulic ? 345 : item.kind === "shaft" ? 412 : 409;
  const range = hydraulic ? tableTravel : travel;
  const height = floor - range * progress;
  const x = item.kind === "shaft" ? 166 : item.kind === "wall" ? 104 : 98;
  return (
    <svg viewBox="0 0 560 480" role="img" aria-label={item.full} fill="none"
      stroke={line} strokeWidth="1.9" strokeLinejoin="round">
      {item.kind === "shaft" ? (
        <g style={{ "--cabin-y": -rise+"px", "--drum-angle": rise/20+"rad" } as CSSProperties}>
          <Shaft />
        </g>
      ) : (
        <>
          <defs>
            <pattern id={id} width="22" height="18" patternUnits="userSpaceOnUse">
              <rect width="22" height="18" fill={deep} stroke="none" />
              <path d="M-11 18 0 0H11L0 18ZM11 18 22 0H33L22 18Z" stroke="none" fill={amber} />
            </pattern>
          </defs>
          <ConstructionLines />
          {hydraulic ? <Hydraulic progress={progress} stripe={stripe} /> : <Wall rise={rise} stripe={stripe} />}
        </>
      )}
      <g stroke={dim} strokeWidth="1.7">
        <path d={`M45 87V${floor-range}M45 ${floor}V428`} strokeDasharray="5 6" />
        <path d={`M45 ${floor-range}V${floor}m-10 0h20M35 ${floor-range}h20`} />
        <path d={`M45 ${floor}v${-range}`} pathLength="100" strokeDasharray="1 4" strokeWidth="10" />
        <g stroke={amber}>
          <path d={`M45 ${floor}V${height}`} strokeWidth="3" />
          <path d={`M47 ${height}H${x}`} strokeDasharray="5 5" />
          <path d={`M32 ${height-7}l14 7-14 7Z`} fill={amber} />
        </g>
      </g>
    </svg>
  );
}
