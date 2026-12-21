import { useId, type ReactNode, type Ref } from "react";
import type { LiftPart } from "@/content/site";

// Одна проекция у шахты, подвижной рамы и ящиков. Передняя грань
// опускается на .18 по X, боковая поднимается на .36 по глубине.
const line = "#abc8e2";
const dim = "#6b89a5";
const steel = "#385774";
const light = "#597996";
const deep = "#102235";
const amber = "#ffb31c";
const darkGold = "#81511f";
export const travel = 161;

type BoxProps = {
  x: number; y: number; w: number; h: number; depth: number;
  face?: string; side?: string; top?: string;
  children?: ReactNode; flank?: ReactNode;
};

// x,y — нижний левый угол фасада, вложенные детали — от его верха.
function Box({ x, y, w, h, depth, face = steel, side = deep, top = light, children, flank }: BoxProps) {
  const rise = depth * .36;
  const drop = w * .18;
  return (
    <g transform={`translate(${x} ${y-h})`}>
      <path d={`M0 0l${depth} ${-rise} ${w} ${drop} ${-depth} ${rise}Z`} fill={top} />
      <g transform={`translate(${w} ${drop}) matrix(1 -.36 0 1 0 0)`}>
        <rect width={depth} height={h} fill={side} />
        {flank}
      </g>
      <g transform="matrix(1 .18 0 1 0 0)">
        <rect width={w} height={h} fill={face} />
        {children}
      </g>
    </g>
  );
}

function Crate({ x, y, w, h, depth }: BoxProps) {
  return (
    <Box x={x} y={y} w={w} h={h} depth={depth} face="#ad6e27" top="#ffbf52" side="#694221"
      flank={<path d={`M${depth*.35} 2v${h-4}M${depth*.8} 2v${h-4}`} stroke="#d39852" />}>
      <rect x={w*.4} width={w*.2} height={h*.3} fill="#744015" stroke="none" />
      <path d={`M5 ${h-6}h11m-11-3h11`} stroke="#ffd681" strokeWidth="1.5" />
    </Box>
  );
}

function Motor({ drum }: { drum: Ref<SVGGElement> }) {
  return (
    <>
      <Box x={164} y={81} w={126} h={8} depth={57} face="#1b3148" />
      <Box x={176} y={70} w={44} h={26} depth={21} face="#304962" flank={<path d="M1 4h19M1 19h19" />}>
        <path d="M6 3v20M12 3v20M18 3v20M24 3v20M30 3v20M36 3v20" />
      </Box>
      <Box x={220} y={74} w={25} h={18} depth={13} face={deep} />
      <g transform="translate(257 64) skewY(10)">
        <path d="M0-20l24-12a20 20 0 0 1 16 37L0 20Z" fill={steel}/>
        {[6,12,18,24].map(x => <path key={x} d={`M${x} ${-20-x*.5}a20 20 0 0 1 12 36`} />)}
        <circle r="20" fill={deep} />
        <circle r="15" fill={steel} />
        <g ref={drum}>
          <path d="M0 -14V14M-14 0H14" strokeWidth="2" />
          <circle r="6" fill={light} />
          <circle cx="0" cy="-10" r="2" stroke="none" fill={amber} />
        </g>
      </g>
    </>
  );
}

function Cabinet() {
  return (
    <g>
      <path d="M352 136v-27l-44-8V66l-22-4M375 135V98l-61-11V61l-30-6" fill="none" strokeWidth="2" />
      <Box x={317} y={182} w={54} h={68} depth={26} face="#273f59" flank={<path d="M5 46h16m-16 5h16m-16 5h16" />}>
        <rect x="5" y="5" width="44" height="58" fill={steel} />
        <rect x="10" y="12" width="16" height="10" fill={deep}/>
        <circle className="motion-light" cx="39" cy="17" r="3" fill={amber} stroke="none" />
        <path d="M7 28H48M11 40v10" />
        <path d="M34 32 22 47h8l-3 11 13-16h-9Z" fill={amber} stroke="none"/>
      </Box>
    </g>
  );
}

function Station() {
  return (
    <>
      <path d="M354 180v30l-14 5v8" strokeWidth="3" />
      <Box x={328} y={262} w={24} h={43} depth={10} face="#2d455e">
        <circle cx="12" cy="12" r="7" fill={deep} />
        <circle cx="12" cy="30" r="7" fill={deep} />
        <path d="M8 14l4-5 4 5ZM8 28l4 5 4-5Z" fill={amber} stroke="none" />
      </Box>
    </>
  );
}

function Platform({ stripe }: { stripe: string }) {
  return (
    <>
      <path d="M247 -240V298M256 -240V298" strokeWidth="2" />
      <Box x={240} y={304} w={20} h={10} depth={10} />
      <Box x={174} y={406} w={126} h={93} depth={51} face="#112537" side="#20354b" top={steel}>
        <path d="M4 5h118v78H4ZM4 5l118 78M4 83 122 5" stroke={dim} />
      </Box>
      <Box x={167} y={419} w={141} h={13} depth={65} face={stripe} side="#81511e" top="#2c455d"
        flank={<path d="M3 6h59" stroke={amber} strokeWidth="2" />} />
      <Box x={184} y={405} w={99} h={9} depth={38} face={light}>
        <path d="M8 5h35m12 0h35" stroke={deep} strokeWidth="4" />
      </Box>
      <g stroke="#ffd078">
        <Crate x={187} y={396} w={47} h={37} depth={35} />
        <Crate x={236} y={405} w={44} h={32} depth={33} />
        <Crate x={198} y={360} w={46} h={32} depth={32} />
      </g>
      {[168,299].map((x,i) => (
        <g key={x} transform={`translate(${x} ${i*24})`}>
          <Box x={0} y={406} w={9} h={94} depth={10} />
          <path d="M4 317v84" stroke={dim} />
          <path d="M-3 319H12v8H-3ZM-3 392H12v8H-3Z" fill={light} />
        </g>
      ))}
      <Box x={167} y={317} w={141} h={9} depth={65} top="#29445d" />
    </>
  );
}

// Точки выносок также задают центры кнопок в LiftExplorer.
export const pins: Record<LiftPart, { x: number; y: number; path: string }> = {
  drive: { x: 65, y: 58, path: "H127L153 53H179" },
  cabinet: { x: 492, y: 67, path: "H440L385 129H369" },
  guides: { x: 65, y: 196, path: "H130L144 182H168" },
  station: { x: 492, y: 191, path: "H436L386 242H351" },
  platform: { x: 65, y: 344, path: "H111L137 318M137 268V420M132 268h10M132 420h10" },
};

export function LiftIllustration({ active, onSelect, cabin, drum }: {
  active: LiftPart;
  onSelect: (id: LiftPart) => void;
  cabin: Ref<SVGGElement>;
  drum: Ref<SVGGElement>;
}) {
  const uid = useId();
  const mesh = `url(#${uid}-mesh)`;
  const stripe = `url(#${uid}-stripe)`;
  const color = (key: LiftPart) => active === key ? amber : line;
  // Дублирующие HTML-кнопки с подписями доступны с клавиатуры.
  const part = (key: LiftPart) => ({
    stroke: color(key), onClick: () => onSelect(key), className: "cursor-pointer",
  });

  return (
    <svg viewBox="0 0 560 480" className="block w-full" role="img"
      aria-label="Шахтный грузовой подъёмник с приводом, направляющими и платформой с грузом"
      fill="none" stroke={line} strokeWidth="1.3" strokeLinejoin="round">
      <defs>
        <pattern id={uid+"-mesh"} width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M0 10 10 0M0 0 10 10" stroke={dim} strokeWidth=".65" opacity=".58" />
        </pattern>
        <pattern id={uid+"-stripe"} width="18" height="14" patternUnits="userSpaceOnUse">
          <rect width="18" height="14" fill={deep} stroke="none" />
          <path d="M-9 14 0 0H9L0 14ZM9 14 18 0H27L18 14Z" stroke="none" fill={amber} />
        </pattern>
        <clipPath id={uid+"-ropes"}><path d="M110 86H420V465H110Z" /></clipPath>
      </defs>

      {/* Линии проекции и примыкающие перекрытия */}
      <g stroke={dim} opacity=".53" strokeWidth="1">
        <path d="M26 407 408 476M56 433 310 479M210 478 486 378M282 477 528 388M85 34 385 88M123 71 298 8" />
        <path strokeDasharray="5 6" d="M151 25V453M407 27V450M16 236 520 327M12 391 487 477M308 304 544 219M282 18v448" />
        <path d="M21 265l130-47 84 15M21 265v9l130-47 84 15M22 425l129-47 84 15M22 425v9l129-47 84 15" />
        <path d="M325 295l88 16 99-36-106-19M325 305l88 16 99-36v-10M413 311v10" />
        <path d="M326 294h123M345 455h104" strokeDasharray="4 4" />
      </g>
      <path d="M93 422 221 374 460 418 331 468Z" stroke="none" fill="#081727" opacity=".72" />
      <Box x={134} y={435} w={211} h={11} depth={106} top="#28455f" side={deep} />
      {/* Задняя стенка, поперечины и диагональные связи */}
      <g transform="matrix(1 .18 0 1 235 28)" stroke={dim}>
        <rect width="172" height="365" fill={deep} opacity=".78" />
        <rect width="172" height="365" fill={mesh} />
        <path d="M0 0 172 183 0 365M172 0 0 183 172 365M0 184H172" strokeWidth="3" />
      </g>
      <g transform="matrix(1 -.36 0 1 151 58)" stroke={dim}>
        <rect width="84" height="366" fill={mesh} />
        <path d="M0 30 84 190 0 345M0 190H84M0 280H84" strokeWidth="3" />
      </g>
      <Box x={231} y={397} w={9} h={372} depth={8} />
      <Box x={399} y={426} w={10} h={372} depth={7} />
      <g transform="matrix(1 -.36 0 1 323 89)" stroke={dim}>
        <rect width="84" height="366" fill={mesh} />
        <path d="M0 10 84 91 0 182 84 270 0 360M0 90H84M0 182H84M0 270H84" strokeWidth="4" />
      </g>
      <g {...part("guides")}>
        {[162,308].map((x,i) => (
          <g key={x} transform={`translate(${x} ${i*26})`}>
            <Box x={1} y={421} w={5} h={341} depth={9} face={active==="guides"? amber : light} />
            <rect width="24" height="341" x="-7" y="80" fill="transparent" stroke="none" />
          </g>
        ))}
      </g>
      <g clipPath={`url(#${uid}-ropes)`}>
        <g ref={cabin} className="lift-cabin">
          <g {...part("platform")}>
            <Platform stripe={stripe} />
            <path d="M167 306 232 284 371 310V418L307 445 167 420Z" fill="transparent" stroke="none"/>
          </g>
        </g>
      </g>
      {/* Передние стойки и верхняя обвязка */}
      <g {...part("guides")}>
        {[149,316].map((x,i) => (
          <g transform={`translate(${x} ${i*30})`} key={x}>
            <Box x={0} y={425} w={10} h={371} depth={7} />
            {[65,144,210,257,339,411].map(y => <circle key={y} cx="5" cy={y} r="1.6" fill={dim} />)}
            <path d="M-3 418H14v8H-3ZM-2 253H12v7H-2Z" fill={steel} />
          </g>
        ))}
      </g>
      <Box x={148} y={61} w={10} h={11} depth={86} />
      <Box x={317} y={91} w={10} h={11} depth={86} />
      <Box x={233} y={30} w={180} h={12} depth={6} />
      <Box x={148} y={88} w={180} h={11} depth={7} />
      <g {...part("drive")}>
        <Motor drum={drum} />
        <rect x="161" y="25" width="146" height="70" fill="transparent" stroke="none" />
      </g>
      <g {...part("cabinet")}><Cabinet /></g>
      <g {...part("station")}><Station /></g>
      <g strokeWidth="1.6" pointerEvents="none">
        {(Object.keys(pins) as LiftPart[]).map(key => {
          const {x,y,path} = pins[key];
          return <path key={key} d={`M${x} ${y}${path}`} stroke={active === key ? amber : "#8fadc8"} />;
        })}
      </g>
    </svg>
  );
}
