import { memo, useId } from "react";
import { Box, Crate } from "./LiftSolids";
import styles from "./Process.module.css";

const panel = "#385874";
const edge = "#81a4c1";
const dark = "#102235";
const amber = "#ffb31c";
const gold = "#ffd479";
const copper = "#995516";

// Пример разговора виден при выборе первого этапа.
const chat = [
  ["Здравствуйте! На складе встал грузовой подъёмник.", "Встал подъёмник."],
  ["Здравствуйте! Какой подъёмник, сколько этажей?", "Сколько этажей?"],
  ["Шахтный, на два этажа.", "Два этажа."],
  ["Приеду, посмотрю на месте и оценю.", "Приеду на осмотр."],
];

function Phone() {
  return (
    <>
      <g transform="translate(66 15) skewY(10)">
        <rect x="7" y="-3" width="70" height="135" rx="10" fill={panel} />
        <path d="M75 11v100m-1-77v15m0 9v9" stroke={edge} strokeWidth="2" />
        <rect width="70" height="135" rx="10" fill="#42627f" />
        <rect x="4" y="4" width="62" height="127" rx="7" fill={dark} />
        <path d="M23 4h25v3q0 5-5 5H27q-4 0-4-5Z" fill="#42627f" stroke="none"/>
        <path d="M30 7h11m-16 118h21" strokeWidth="2"/>
        <path d="M9 85 61 33V17L9 69Z" fill="#294863" opacity=".5" stroke="none"/>
        <g transform="translate(35 61)">
          <circle r="23" fill="#264560" stroke={edge} />
          <circle r="19" fill="#1d3349" stroke="#688aa8"/>
          <path d="M-11-11q-5 5 5 16t17 7l3-4-8-6-4 4-8-8 4-4-5-8Z"
            stroke={gold} fill={amber} />
          <path d="M1-9q7 1 8 8m-8-13q12 1 13 13" stroke={amber} strokeWidth="1.8"/>
        </g>
      </g>
      <g className={styles.message}>
        <path d="M127 23h50q6 0 6 6v24q0 6-6 6h-31l-12 9v-9h-7q-6 0-6-6V29q0-6 6-6Z"
          stroke={gold} fill={copper} transform="translate(0 3)"/>
        <path d="M127 23h50q6 0 6 6v24q0 6-6 6h-31l-12 9v-9h-7q-6 0-6-6V29q0-6 6-6Z"
          stroke={gold} fill={amber} />
        <path d="M132 35h39m-39 11h25" stroke="#613713" strokeWidth="3" />
      </g>
      <g className={styles.reply}>
        <path d="M41 101h47q6 0 6 6v20q0 6-6 6h-5v9l-13-9H41q-6 0-6-6v-20q0-6 6-6Z"
          fill="#466887"/>
        {[51,64,77].map(x => <circle key={x} cx={x} cy="117" r="3" fill="#d0e6f8" stroke="none"/>)}
      </g>
    </>
  );
}

// Размеры относятся к примеру двухэтажного подъёмника.
function Survey() {
  return (
    <>
      <g strokeWidth="1.35">
        <path d="M54 33 91 20l64 12v112l-37 13-64-12Z" fill="#1b344c" />
        <path d="M54 33l64 12 37-13M118 45v112M54 145l37-13 64 12M91 20v112" />
        <path d="M59 38v105m54-94v105m9-106v104m28-115v103M54 41l64 12 37-13"/>
        <path d="M59 42l54 65-54 35m54-89L59 97l54 56m9-104 28 33-28 34 28 25m0-102-28 53 28 9"
          stroke={edge} strokeDasharray="4 3" />
        <path d="M54 86l64 12 37-13M54 90l64 12 37-13"/>
      </g>
      <g stroke={amber} strokeWidth="1.25" className={styles.dimensions}>
        <path d="M45 32H27m18 113H27M33 32v113m-4-109 8-8m-8 121 8-8"/>
        <path d="M58 25V9m60 27V20M53 13l72 13M54 16l8-6m52 18 8-6"/>
        <path d="M156 85h38m-32-5 8 10M166 85v19" />
      </g>
      <g fill="#ffc34c" stroke="none" textAnchor="middle" fontSize="12" fontWeight="600" className={styles.sizes}>
        <text transform="translate(24 88) rotate(-90)">5,8 м</text>
        <text transform="translate(90 14) rotate(10)">2,2 м</text>
        <text x="179" y="77">3,6 м</text>
        <text x="85" y="71" transform="rotate(10 85 71)" stroke="#1b344c" strokeWidth="4" paintOrder="stroke">до 2 т</text>
      </g>
      {/* Рулетка и выдвинутая стальная лента */}
      <g stroke={gold}>
        <path d="M78 151l52-14 16 7-54 15Z" fill={amber} />
        <path d="M78 151v8l14 5v-6Z" fill={panel} stroke={edge}/>
        <path d="M89 149l7 3m0-5 4 2m3-4 4 2m3-4 7 3m0-5 4 2" stroke="#744210"/>
        <path d="M121 133q1-19 18-24l20-5q25-2 26 21v19l-15 6-5 7-43-9Z" fill={copper}/>
        <path d="M121 133q1-22 22-21 25 1 26 25v15l-5 6-43-9Z" fill={amber}/>
        <path d="M121 142l48 9 15-6m-15 6v-16l16-6M143 112l16-8"/>
        <ellipse cx="145" cy="134" rx="15" ry="16" stroke={dark} fill={panel}/>
        <circle cx="145" cy="134" r="9" stroke={edge} fill={dark}/>
        <path d="M140 107l16-4 8 2-17 5Z" fill={panel} stroke={edge} />
      </g>
    </>
  );
}

function Contract() {
  return (
    <g transform="rotate(-8 106 88)">
      <rect x="52" y="21" width="110" height="140" rx="5" fill="#20354b" stroke={edge} />
      <rect x="48" y="17" width="110" height="140" rx="5" fill={panel} />
      <path d="M56 24h94v125H56z" fill="#1c3249" />
      <path d="M61 30h84v114H61z" stroke="#587891" strokeWidth=".8" />
      <path d="M82 26V15h13a8 8 0 0 1 16 0h13v11Z" fill="#6383a1"/>
      <circle cx="103" cy="15" r="3" fill={dark} />
      <text x="103" y="46" fontSize="13" fill="#e1effb" stroke="none" fontWeight="700" textAnchor="middle">Договор</text>
      {["Работы", "Сроки", "Стоимость", "Оплата"].map((item, i) => (
        <g key={item} transform={`translate(69 ${62 + i * 15})`}>
          <path d="M0 4h68" stroke="#526f8a" strokeWidth="1"/>
          <text fontSize="10" fill="#cfe2f3" stroke="none">{item}</text>
          <path className={styles.ink} pathLength="1" style={{ animationDelay: 200 + i * 370 + "ms" }}
            d="M58-4l3 3 6-7" stroke={amber} strokeWidth="2.6"/>
        </g>
      ))}
      <path d="M69 132h30m8 0h30" stroke={edge}/>
      <path className={styles.ink} pathLength="1" style={{ animationDelay: "1.9s" }}
        d="M69 129q10-20 8-6t8-2q0 9 11 2" />
      <path className={styles.ink} pathLength="1" style={{ animationDelay: "2.5s" }}
        d="M108 126q8-16 7-4t8 0q1 7 12 1" stroke={amber}/>
      <g transform="translate(141 134) rotate(29)" stroke={gold}>
        <path d="M0 0l-6-16v-78a6 6 0 1 1 12 0v78Z" fill={copper}/>
        <path d="M0 0l-5-16h10Z" fill="#f3d9a8"/>
        <path d="M-5-18v-75h6v75Z" fill={amber}/>
        <path d="M-6-81H6m-12 5H6M-6-27H6M0 0v-5" strokeWidth="2"/>
        <path d="M6-94h4v29" stroke={edge} strokeWidth="2.5"/>
      </g>
    </g>
  );
}

function Rig() {
  const stripe = useId();
  return (
    <>
      <defs>
        <pattern id={stripe} width="12" height="9" patternUnits="userSpaceOnUse">
          <rect width="12" height="9" stroke="none" fill={dark}/>
          <path d="M-6 9 0 0H6L0 9ZM6 9 12 0H18L12 9Z" stroke="none" fill={amber} />
        </pattern>
      </defs>
      <Box x={31} y={147} w={101} h={6} depth={48} />
      <g className={styles.frame}>
        <path d="M40 139V32l40-14 84 15v107l-40 14Z" fill="#16293e" />
        <path d="M80 18v107l84 15M40 139l40-14m2-101 76 109M158 38 82 122m-2-45 82 15" stroke="#6889a8"/>
        <path d="M124 154V47l40-14-40 66 40 41V33m-40 14 40 42-40 65" stroke={edge} strokeWidth="2"/>
        <path d="M48 37v100m66-88v99" strokeWidth="2.6"/>
        <Box x={39} y={141} w={5} h={111} depth={4} />
        <Box x={159} y={140} w={5} h={108} depth={4} />
        <Box x={38} y={36} w={85} h={7} depth={42} />
      </g>
      <g className={styles.motor}>
        <Box x={64} y={25} w={44} h={16} depth={15}>
          <path d="M5 3v10M10 3v10M15 3v10M20 3v10"/>
          <circle cx="34" cy="8" r="7" fill={dark}/>
          <circle cx="34" cy="8" r="3" fill={amber} stroke="none"/>
        </Box>
      </g>
      <g className={styles.cage}>
        <path d="M83 43v49m6-48v49" className={styles.rope}/>
        <g className={styles.trial}>
          <Box x={50} y={136} w={62} h={8} depth={31} face={`url(#${stripe})`}/>
          <Box x={63} y={129} w={35} h={4} depth={19} />
          <g stroke={gold}><Crate x={65} y={125} w={30} h={23} depth={18} /></g>
          <path d="M51 128V90l60 11v38m0-38 29-11v38" strokeWidth="2"/>
          <Box x={50} y={90} w={62} h={4} depth={28} />
        </g>
      </g>
      <g className={styles.pillar}>
        <Box x={118} y={155} w={6} h={111} depth={5} />
        <Box x={124} y={87} w={13} h={22} depth={6}>
          <path d="M7 4 3 12h4l-2 7 6-10H7Z" stroke="none" fill={amber} />
        </Box>
      </g>
      <g className={styles.wrench} stroke={gold}>
        <path d="M176 94a15 15 0 0 0-19 18l-37 34a8 8 0 1 0 11 11l36-36a15 15 0 0 0 19-17l-10 9-9-3-2-8Z"
          fill={copper} strokeWidth="2"/>
        <path d="M132 147l30-30" stroke={amber} strokeWidth="5"/>
        <circle cx="126" cy="151" r="3" fill={dark}/>
      </g>
    </>
  );
}

function Warranty() {
  return (
    <>
      <g transform="rotate(8 128 91)">
        <path d="M74 26h76l18 17v106H74Z" fill={dark}/>
        <path d="M68 20h78l17 17v106H68Z" fill={panel}/>
        <path d="M75 26h65l16 16v95H75Z" fill="#203a53" stroke={edge} />
        <path d="M145 20v18h18Z" fill="#789cbd"/>
        <path d="M89 44h48m-48 7h39M88 64h57M88 73h57M88 83h57M88 93h57M88 103h57M88 113h41M88 123h35" stroke={edge}/>
      </g>
      <g>
        <path d="M39 54q27-2 48-18l9 1q17 13 44 17v37q0 40-45 61h-9q-47-21-47-62Z" fill={dark}/>
        <path d="M39 54q29-4 48-18 17 14 47 18v36q0 39-48 62-47-21-47-62Z" fill={amber} stroke={gold} strokeWidth="2"/>
        <path d="M47 61q22-4 40-16 17 12 39 16v29q0 33-40 53-39-19-39-53Z" fill="#294965" stroke={dark} />
        <path d="M87 46q18 12 38 16v28q0 31-39 52Z" fill="#172f47" stroke="none"/>
        <path d="M52 65q21-4 35-14 16 11 34 14v25q0 29-35 47-34-18-34-47Z" stroke={edge}/>
        <path className={styles.tick} pathLength="1" d="M66 90l14 14 30-32" stroke={amber} strokeWidth="9" />
      </g>
      <g className={styles.stamp}>
        <g transform="translate(145 126) rotate(-12)">
          <path d="M-32 19l-9 24 15-6 9 9 9-19M10 26l12 20 7-11 13 4-13-24" stroke={gold} fill={copper} />
          <rect x="-43" y="-23" width="86" height="46" rx="6" fill={dark} stroke={gold} strokeWidth="2"/>
          <rect x="-39" y="-19" width="78" height="38" rx="3" fill="#362c22" stroke={amber}/>
          <text y="6" textAnchor="middle" fill="#ffc346" fontSize="18" fontFamily="var(--font-display)"
            fontWeight="800" stroke="none">1 год</text>
        </g>
      </g>
    </>
  );
}

const scenes = [Phone, Survey, Contract, Rig, Warranty];

export const AssemblyScene = memo(function AssemblyScene({ stage }: { stage: number }) {
  const Drawing = scenes[stage];
  if (!Drawing) return null;
  return (
    <>
      <svg viewBox="0 0 220 180" className={styles.sketch} fill="none" stroke="#b3cee5"
        strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">
        <g stroke="#6484a1" opacity=".8" strokeWidth=".85">
          <path d="M12 38H207M15 137H205M40 9v157M174 11v157M106 4v172" strokeDasharray="4 6"/>
          <path d="M22 30v16m-7-8h14M199 129v16m-7-8h14M11 132l183 35m-166-3 171-51M38 169h50m19 0h62"/>
        </g>
        <path d="M21 146 99 126 197 144 116 166Z" fill="#0b1c2d" opacity=".84" stroke="none"/>
        <Drawing />
      </svg>
      {stage === 0 && <div className={styles.chat}>
        {chat.map(([text, short], i) => (
          <span key={i} style={{ animationDelay: i * 620 + "ms" }} data-short={short}>
            <span>{text}</span>
          </span>
        ))}
      </div>}
    </>
  );
});
