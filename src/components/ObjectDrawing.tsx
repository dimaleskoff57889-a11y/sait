import { Fragment, type ReactNode } from "react";
import type { ObjectDrawingKind } from "@/content/site";
import styles from "./ObjectCard.module.css";

/*
 * Условные иллюстрации для портфолио. Одинаковая проекция
 * у корпусов, вывесок и техники. Единица чертежа условная.
 */
const face = "#2a4057";
const side = "#1b2c40";
const roof = "#385169";
const glass = "#102235";
const line = "#a4c0d8";
const dim = "#6887a3";
const gold = "var(--color-signal-400)";

function repeat(n: number, draw: (i: number) => ReactNode) {
  return Array.from({ length: n }, (_, i) => <Fragment key={i}>{draw(i)}</Fragment>);
}

function ribs(width: number, step: number, top: number, bottom: number) {
  return Array.from({ length: Math.floor((width-1)/step) },
    (_, i) => `M${(i+1)*step} ${top}V${bottom}`).join("");
}

/** x,y — левый нижний угол фасада. Дочерние элементы рисуются от верхнего. */
function Block({ x, y, w, h, depth: d, children, flank, ribbed, skylights }: {
  x: number; y: number; w: number; h: number; depth: number;
  children?: ReactNode; flank?: ReactNode; ribbed?: boolean; skylights?: boolean;
}) {
  const drop = w * .2;
  const rise = d * .32;
  return (
    <g transform={`translate(${x} ${y - h})`}>
      <path d={`M0 0l${d} ${-rise} ${w} ${drop} ${-d} ${rise}Z`} fill={roof} />
      <path d={`M0 0l${d} ${-rise} ${w} ${drop}`} transform="translate(0 -3)" />
      <path d={`M0 -3v3M${d} ${-rise-3}v3M${w+d} ${drop-rise-3}v3`} />
      {skylights && (
        <g transform="matrix(1 .2 1 -.32 0 0)" stroke={dim} fill={side}>
          {repeat(4, i => (
            <path transform={`translate(${w-32-i*32} ${d-52})`}
              d="M0 0h13v38H0ZM0 13h13M0 25h13" />
          ))}
        </g>
      )}
      <g transform={`translate(${w} ${drop}) matrix(1 -.32 0 1 0 0)`}>
        <rect width={d} height={h} fill={side} />
        <path d={ribs(d, 5, 2, h-1)} stroke={dim} opacity=".58" strokeWidth=".7" />
        <path d={`M0 4H${d}M0 ${h-5}H${d}`} stroke={dim} />
        {flank}
      </g>
      <g transform="matrix(1 .2 0 1 0 0)">
        <rect width={w} height={h} fill={face} />
        {ribbed && <path d={ribs(w, 4, 3, h-4)} stroke={dim} strokeWidth=".65" opacity=".62" />}
        <path d={`M0 4H${w}M0 ${h-5}H${w}`} stroke={dim} />
        {children}
      </g>
    </g>
  );
}

function Sign({ file, x, y, w, h }: {
  file: string; x: number; y: number; w: number; h: number;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="1" y="2" width={w} height={h} fill={glass} stroke="none" />
      <rect width={w} height={h} fill="#f2f6fa" stroke="#f2f6fa" rx="1" />
      <image href={`/logos/objects/${file}`} x="3" y="2" width={w-6} height={h-4} />
    </g>
  );
}

function Windows({ x, y, n, w = 12, h = 9, lit = -1 }: {
  x: number; y: number; n: number; w?: number; h?: number; lit?: number;
}) {
  return (
    <g transform={`translate(${x} ${y})`} strokeWidth=".85">
      {repeat(n, i =>
        <rect x={i*w} width={w-1} height={h} stroke={i === lit ? gold : dim}
          fill={i === lit ? "#895322" : glass} />)}
      <path d={`M0 ${h*.32}H${n*w-1}`} stroke={line} opacity=".74" />
    </g>
  );
}

function Gate({ x, y, w = 25, h = 25, active = false }: {
  x: number; y: number; w?: number; h?: number; active?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} fill={glass} stroke={active ? gold : line} />
      {repeat(active ? 2 : Math.floor(h/4), i =>
        <path d={`M2 ${i*4+2}H${w-2}`} stroke={active ? gold : dim} strokeWidth=".9" />)}
      {active && <g stroke={gold} fill="#815227">
        <rect x="4" y={h-10} width={w-8} height="8" />
        <path d={`M${w/2} ${h-10}v4M3 ${h-1}h${w-6}`} />
      </g>}
      <path d={`M-2 ${h}v-8M${w+2} ${h}v-8`} stroke={gold} strokeWidth="2" />
    </g>
  );
}

function Truck({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <Block x={0} y={0} w={42} h={20} depth={14} ribbed />
      <g transform="matrix(1 .2 0 1 0 0)">
        <path d="M42 0v-17h11l6 9v8z" fill="#8a5722" stroke={gold} />
        <path d="M45-14h7l4 6H45z" fill={glass} stroke={gold} />
        <path d="M0 0h59v3H0z" fill={glass} />
        {[8, 17, 49].map(cx => <circle key={cx} cx={cx} cy="3" r="4" fill={glass} />)}
      </g>
      <path d="M42-8.6l14-4.5 11 2.2-14 4.5zM53-6.4l14-4.5 6 10-14 4.5z" fill={side} stroke={gold} />
      <path d="M59 3.6l14-4.5V10l-14 4.8z" fill="#855223" stroke={gold} />
      <path d="M62 7l8-2.5m-8 6 8-2.5" stroke={glass} />
    </g>
  );
}

function Store({ logo }: { logo: string }) {
  return (
    <>
      <Block x={28} y={117} w={166} h={63} depth={89} skylights ribbed flank={
        <>
          <Windows x={5} y={11} n={8} w={10} />
          <Gate x={15} y={34} active />
          <Gate x={55} y={34} />
        </>
      }>
        <path d="M0 28H166" stroke={gold} strokeWidth="2" />
        <Windows x={5} y={35} n={12} w={13} h={21} />
      </Block>
      <Block x={56} y={134} w={88} h={83} depth={25}>
        <Sign file={logo} x={6} y={8} w={76} h={23} />
        <Windows x={7} y={38} n={6} h={39} w={12.5} />
        <path d="M-5 49h97v4H-5z" stroke={gold} fill="#935721" />
        <path d="M28 82V58h32v24M44 58v24" />
      </Block>
      <path d="M53 134l92 18 10-3m-108-12 98 19 14-4" stroke={dim} />
      {repeat(3, i => <path d={`M${156+i*11} ${145+i*2.2}v-10`} stroke={gold} strokeWidth="2.2" />)}
    </>
  );
}

function Distribution({ logos }: { logos: string[] }) {
  return (
    <>
      <Block x={32} y={118} w={178} h={72} depth={74} skylights ribbed flank={
        <>
          <Windows x={6} y={10} n={6} w={10.5} h={12} />
          <Windows x={6} y={31} n={6} w={10.5} lit={3} />
          <Gate x={43} y={50} w={20} h={20} />
        </>
      }>
        <Sign file={logos[0]} x={13} y={9} w={58} h={18} />
        <Sign file={logos[1]} x={76} y={9} w={86} h={18} />
        <path d="M0 33h178" stroke={gold} strokeWidth="2.5" />
        {repeat(5, i => <Gate x={9+i*34} y={42} active={i===3} />)}
      </Block>
      <Truck x={22} y={131} />
    </>
  );
}

function Stack({ x, y, h }: { x: number; y: number; h: number }) {
  return (
    <g transform={`translate(${x} ${y-h})`}>
      <path d={`M0 0h10l3 ${h}H-3z`} fill={face} />
      <path d="M0 9h10M0 16h10" stroke={gold} strokeWidth="4" />
      <path d={`M3 0L1 ${h}`} stroke={dim} />
      <path d="M-2 0h14" strokeWidth="2" />
    </g>
  );
}

function Factory({ logo }: { logo: string }) {
  return (
    <>
      <Stack x={190} y={106} h={98} />
      <Stack x={214} y={106} h={84} />
      <Block x={51} y={103} w={165} h={55} depth={62} ribbed
        flank={<Windows x={6} y={14} n={5} w={10} h={17} />}>
        <Windows x={8} y={10} n={12} h={17} />
      </Block>
      <Block x={25} y={124} w={177} h={41} depth={38} flank={<Gate x={8} y={14} w={22} active />}>
        <Windows x={6} y={9} n={15} w={11} h={20} />
        <path d="M0 33h177" stroke={gold} />
      </Block>
      <Block x={51} y={135} w={58} h={90} depth={35} flank={
        repeat(3, i => <Windows x={4} y={10+i*20} n={3} w={9} h={13} />)
      }>
        <Sign file={logo} x={6} y={11} w={46} h={34} />
        <Windows x={5} y={55} n={4} h={33} />
        <path d="M-2 58h62v4H-2z" stroke={gold} fill={side} />
      </Block>
    </>
  );
}

function Plant({ logo }: { logo: string }) {
  return (
    <>
      <Block x={24} y={119} w={168} h={51} depth={69} ribbed flank={
        <>
          <Windows x={5} y={9} n={6} w={10} />
          <Gate x={9} y={25} w={21} h={24} />
          <Gate x={40} y={25} w={21} h={24} active />
        </>
      }>
        <Windows x={7} y={10} n={14} w={11} h={25} />
      </Block>
      {repeat(3, i => (
        <g transform={`translate(${24+i*56} ${68+i*11.2})`}>
          <path d="M56-10l69-22.08v21.2L56 11.2Z" fill={side} />
          <path d="M0 0L56-10l69-22.08L69-22.08Z" fill={roof} />
          <path d="M0 0L56-10v21.2Z" fill={face} />
          <path d="M12 0l39-7V6Z" fill={glass} stroke={dim} />
          <path d="M0 0L56-10" stroke={gold} />
        </g>
      ))}
      <Block x={111} y={144} w={70} h={74} depth={37} flank={
        repeat(3, i => <Windows x={5} y={9+i*19} n={3} w={9} />)
      }>
        <Sign file={logo} x={10} y={6} w={50} h={33} />
        <path d="M-3 44h76v4H-3z" fill="#855223" stroke={gold} />
        <Windows x={7} y={50} n={5} w={11.4} h={22} />
      </Block>
      <Truck x={28} y={133} />
    </>
  );
}

function Arena({ logo }: { logo: string }) {
  return (
    <>
      {[55, 247].map(x => (
        <g key={x} transform={`translate(${x} 24)`}>
          <path d="M8 0L2 65h13zM4 35l8-10-6-9" fill={side} />
          <rect y="-4" width="18" height="9" fill={face} />
          <path d="M3-1h12M3 2h12" stroke={gold} />
        </g>
      ))}
      <ellipse cx="160" cy="126" rx="131" ry="33" fill={side} stroke={dim} />
      <path d="M38 81v40c0 44 244 44 244 0V81" fill={face} />
      {repeat(31, i => {
        const a = i * Math.PI / 30;
        const x = 160 - 121*Math.cos(a);
        const y = 81 + 33*Math.sin(a);
        return <path d={`M${x} ${y}v40`} stroke={i % 3 ? line : gold} strokeWidth={i%3 ? 1 : 2} />;
      })}
      <path d="M38 94c0 44 244 44 244 0M38 113c0 44 244 44 244 0" />
      <path d="M25 80c0 52 270 52 270 0v9c0 52-270 52-270 0z" fill={side} stroke={gold} />
      <ellipse cx="160" cy="80" rx="135" ry="39" fill={roof} />
      {repeat(56, i => {
        const a = i * Math.PI / 28;
        return <line x1={160+85*Math.cos(a)} y1={80+20*Math.sin(a)}
          x2={160+135*Math.cos(a)} y2={80+39*Math.sin(a)} stroke={i%2 ? dim : line} />;
      })}
      <ellipse cx="160" cy="80" rx="87" ry="21" fill={glass} />
      <ellipse cx="160" cy="85" rx="73" ry="14" fill={face} stroke={dim} />
      <path d="M74 81c0 27 172 27 172 0" stroke={gold} strokeWidth="2" />
      <Sign file={logo} x={144} y={103} w={32} h={32} />
      <path d="M134 154v-14h52v14z" fill={glass} />
      <path d="M145 140v14m10-14v14m10-14v14m10-14v14" />
      <path d="M126 156h68m-73 4h78" stroke={dim} />
    </>
  );
}

function Warehouse({ logo }: { logo: string }) {
  return (
    <>
      <Block x={32} y={114} w={157} h={68} depth={94} skylights ribbed
        flank={repeat(3, i => <Windows x={5} y={12+i*16} n={8} w={10.5} h={8} />)}>
        <Windows x={9} y={14} n={10} w={14} />
        {repeat(4, i => <Gate x={11+i*37} y={34} h={30} />)}
      </Block>
      <Block x={17} y={124} w={82} h={86} depth={33} flank={<Windows x={3} y={12} n={3} w={9} h={30} />}>
        <Sign file={logo} x={8} y={8} w={66} h={30} />
        <Windows x={6} y={44} n={6} w={12} h={11} />
        <Windows x={6} y={59} n={6} w={12} h={25} />
        <path d="M-2 60h86v4H-2z" stroke={gold} fill={side} />
      </Block>
      <path d="M108 101l104 21 21-7-105-21z" fill={roof} />
      <path d="M108 101l104 21v5l-104-21z" fill="#84511e" stroke={gold} />
      <path d="M114 107v31m88-13v27" />
      <Truck x={137} y={147} />
    </>
  );
}

function Academy({ logo }: { logo: string }) {
  return (
    <>
      <Block x={25} y={114} w={212} h={65} depth={52} flank={
        repeat(3, i => <Windows x={7} y={10+17*i} n={4} w={10} h={11} />)
      }>
        {repeat(3, row => repeat(15, col =>
          <rect x={6+col*13.8} y={10+row*18} width="6.8" height="11" fill={glass}
            stroke={(col+row)%6 === 1 ? gold : line} />))}
        <path d="M0 25H212M0 44H212" stroke={dim} />
      </Block>
      <Block x={87} y={140} w={66} h={94} depth={47} flank={
        repeat(4, i => <Windows x={6} y={10+20*i} n={4} w={9} h={13} />)
      }>
        <path d="M-4 0l37-21L70 0z" fill={roof} />
        <path d="M33-21v-18l20 5-20 3" fill="#976027" stroke={gold} />
        <Sign file={logo} x={19} y={5} w={28} h={32} />
        <Windows x={8} y={44} n={5} w={10.2} h={42} />
        <path d="M0 41h66M0 87h66" stroke={gold} strokeWidth="2" />
        {repeat(6, i => <path d={`M${7+i*10.4} 44v41`} strokeWidth="2.8" />)}
        <path d="M-3 91h72m-76 4h84m-88 4h92" />
      </Block>
    </>
  );
}

function Silo({ x, y, h }: { x: number; y: number; h: number }) {
  return (
    <g transform={`translate(${x} ${y-h})`}>
      <path d={`M-16 0v${h}c0 10 32 10 32 0V0`} fill={face} />
      <path d={`M-10 5v${h-1}M9 5v${h-1}M13 3v${h-1}`} stroke={dim} />
      {repeat(3, i => <path d={`M-16 ${h*(.2+.31*i)}c0 10 32 10 32 0`} stroke={i ? dim : gold} />)}
      <path d="M-16 0L0-10 16 0C16 9-16 9-16 0Z" fill={roof} />
      <path d="M0-10v-6h10" stroke={gold} />
    </g>
  );
}

function Silos({ logo }: { logo: string }) {
  return (
    <>
      {repeat(4, i => <Silo x={105+i*38} y={114+i*7.6} h={94} />)}
      <path d="M104 10l128 26m-128-20 128 26" />
      <Block x={226} y={125} w={31} h={91} depth={23} ribbed>
        {repeat(4, i => <Windows x={4} y={9+19*i} n={2} w={12} lit={i===0?0:-1} />)}
      </Block>
      <Block x={35} y={128} w={149} h={54} depth={65} ribbed flank={
        <>
          <Windows x={5} y={8} n={5} w={11} />
          <Gate x={23} y={23} w={30} h={27} active />
        </>
      }>
        <Sign file={logo} x={8} y={9} w={91} h={17} />
        <Windows x={7} y={34} n={9} w={10} h={13} />
        <Gate x={111} y={21} w={28} h={29} />
      </Block>
    </>
  );
}

export function ObjectDrawing({ kind, logos }: { kind: ObjectDrawingKind; logos: string[] }) {
  const logo = logos[0];
  return (
    <svg viewBox="0 0 320 180" aria-hidden className={styles.drawing}
      stroke={line} strokeWidth="1.15" strokeLinejoin="round" fill="none">
      {/* Вспомогательные линии основания */}
      <g stroke={dim} opacity=".55" strokeWidth=".8">
        <path d="M4 115l295 59M2 126l254 51M134 176l181-58M159 179l155-50M25 140V43m264 89V46" />
        <path strokeDasharray="3 5" d="M16 40l284 57M13 92l286-77M76 22v137M241 13v153" />
      </g>
      <path d="M19 126l116-40 166 32-121 49z" fill="#091522" fillOpacity=".5" stroke="none" />
      {kind === "store" && <Store logo={logo} />}
      {kind === "distribution" && <Distribution logos={logos} />}
      {kind === "factory" && <Factory logo={logo} />}
      {kind === "plant" && <Plant logo={logo} />}
      {kind === "arena" && <Arena logo={logo} />}
      {kind === "warehouse" && <Warehouse logo={logo} />}
      {kind === "academy" && <Academy logo={logo} />}
      {kind === "silos" && <Silos logo={logo} />}
    </svg>
  );
}
