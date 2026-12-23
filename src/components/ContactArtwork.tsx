import { LogoMark } from "./LogoMark";
import styles from "./Contacts.module.css";

const dark = "#102235";
const panel = "#385874";
const edge = "#81a4c1";
const amber = "#ffb31c";
const gold = "#ffd479";
const copper = "#995516";

export function CallHours() {
  return (
    <svg aria-hidden viewBox="0 0 72 64" fill="none" stroke="#b3cee5" strokeWidth="1.6"
      strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 32h68M33 2v60M9 10h52M10 55h52" stroke="#62839f" strokeDasharray="3 4" />
      <circle cx="37" cy="32" r="25" fill={panel} />
      <circle cx="33" cy="32" r="25" fill="#243f59" />
      <circle cx="33" cy="32" r="21" fill={dark} stroke={edge} />
      {Array.from({ length: 12 }, (_, i) =>
        <path key={i} d="M33 14v2" transform={`rotate(${i * 30} 33 32)`} />)}
      <path d="M33 20v12l-10 6" stroke={amber} strokeWidth="3" />
      <circle cx="33" cy="32" r="2" fill={amber} stroke={gold} />
      <path d="M49 10a26 26 0 0 1 11 22" stroke={amber} strokeWidth="3" />
    </svg>
  );
}

export function ServiceArea() {
  return (
    <svg aria-hidden viewBox="0 0 72 64" fill="none" stroke="#b3cee5" strokeWidth="1.55"
      strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 29h64M20 5v54M50 5v54" stroke="#62839f" strokeDasharray="3 4" />
      <path d="m8 26 18-7 19 8 15-6 7 28-20 8-21-8-21 7Z" fill="#3c5b7a"/>
      <path d="M26 19v30l21 8-2-30Z" fill="#203952" />
      <path d="m9 37 17-6 20 9 15-6M16 23l-2 30m43-1-3-28" stroke={edge} />
      <path d="m13 47 10-5q3-1 7 0l8 3 12-4" stroke={amber} strokeDasharray="3 4" strokeWidth="2"/>
      <path d="M39 41S25 24 25 17a14 14 0 1 1 28 0c0 8-14 24-14 24Z" fill={amber} stroke={gold}/>
      <circle cx="39" cy="17" r="6" fill={dark} stroke={copper}/>
    </svg>
  );
}

// Дальний план и корпуса склада. На схеме нет адреса или координат клиента.
function Skyline() {
  return (
    <g fill="#203e59" stroke="#769bb9" strokeWidth="1.2" opacity=".77">
      <path d="M10 150H572M25 154h510M25 150V96h31v54m-23-40h14m-14-6h14m-14 12h14
        M70 150v-33h47v33m94 0v-48h77v48m-10 0V75h38v75m-34-68h28m-28 6h28m-28 6h28M311 150v-41h54v41" />
      {/* Изгибающаяся башня и стеклянные фасады */}
      <path d="M46 150C45 105 93 86 83 48l-8-4 26 5c14 41-24 66-20 101Z" />
      <path d="M74 44C55 84 108 121 105 150H70c0-23-32-66 4-106Z" fill="#2a4a66" />
      <path d="M74 44c-3 42 46 69 44 106H99C95 106 54 88 74 44Z" />
      <path d="M67 56l34 5m-39 6 40 5M58 78l41 5m-42 6 38 5m-36 6 33 5m-36 6 46 6" />
      <path d="M118 150V35l25-9 13 6v118Z" fill="#22415d"/>
      <path d="M143 26v124m8-118v118m-26-115v109m6-110v114m6-115v105" />
      <path d="M154 150V35q12-19 41-25v140Z" fill="#193651" />
      <path d="M195 10q8 11 9 26v114h-9Z" />
      <path d="M163 33v98m8-104v100m8-105v101m8-106v103M117 150V72l-13 6v72" />
      {Array.from({ length: 11 }, (_, i) =>
        <path key={i} d={`M118 ${44+i*8}l25-8 12 6 40-12 8 5`} opacity=".72"/>)}
      <path d="M213 150V61l13-5V44l20-6 12 6v106Z" fill="#2d4d69"/>
      <path d="M213 61l16 8v81m-3-94 15 7v87m5-112v112m6-107v107M20 150v-22h40v22" />
      <path d="M380 92V42h13v50m10 3V59h13v36M376 42h21m3 17h19"/>
      <path d="M381 50h11m12 17h11" stroke={amber} strokeWidth="4" />
    </g>
  );
}

function Warehouse() {
  return (
    <g strokeWidth="1.45">
      <path d="m333 85 169-33 82 24-169 36Z" fill="#466582"/>
      <path d="m333 85 82 27v77l-82-25Z" fill="#233e56"/>
      <path d="M415 112l169-36v78l-169 35Z" fill="#28455f"/>
      <path d="m333 90 82 27 169-36m-251 72 82 26 169-35" stroke={edge}/>
      <g transform="matrix(1 -.21 0 1 415 112)">
        <path d="M0 11h169M0 37h169M0 68h169M5 77V38M164 77V38" stroke={edge} />
        {Array.from({ length: 12 }, (_, i) =>
          <path key={i} d={`M${6+i*13} 17h12v13h-12Zm0 6h12`} fill={dark} stroke={edge} />)}
        {[16,68,120].map((x,i) => (
          <g key={x} transform={`translate(${x} 42)`} stroke={i === 1 ? amber : edge}>
            <path d="M0 35V0h36v35Z" fill={dark}/>
            <path d="M4 5h28m-28 5h28m-28 5h28m-28 5h28m-28 5h28" />
            <path d="M-3 35v-8m42 8v-8" stroke={amber} strokeWidth="3"/>
          </g>
        ))}
      </g>
      <path d="m342 105 62 20v13l-62-20Z" fill={dark}/>
      <path d="M353 109v12m12-8v13m13-9v13m13-9v13" stroke={edge}/>
      {[0,1,2].map(i =>
        <path key={i} d="m386 91 102-21 9 3-102 21Z" fill={dark}
          transform={`translate(${i*19} ${i*5.5})`} stroke={edge}/>)}
    </g>
  );
}

function Wheel({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y}) skewY(-12)`}>
      <path d="M0-24h-8a21 24 0 0 0 0 48H0Z" fill="#081727" stroke="#516c84" />
      <ellipse rx="21" ry="24" fill={dark} />
      <ellipse rx="13" ry="16" fill="#4a6986" />
      <ellipse rx="9" ry="11" fill={dark} stroke={edge} />
      <ellipse rx="4" ry="5" fill="#90abc4" />
      <path d="M0-16v5m0 22v5m-13-16h4m18 0h4" stroke={edge} />
    </g>
  );
}

function Ladder() {
  return (
    <g strokeWidth="1.7">
      <path d="M129 124v6l108 22v-9M244 88v7l98 20v-7" strokeWidth="4" stroke={dark}/>
      <path d="M129 124v6l108 22v-9M244 88v7l98 20v-7" />
      <g transform="matrix(1 -.30 1 .20 98 118)">
        <path d="M0 0h201v45H0Z" fill="#0c1a29" opacity=".56" stroke="none"/>
        {Array.from({ length: 10 }, (_, i) =>
          <path key={i} d={`M${9+i*20} 0v45`} strokeWidth="3" />)}
      </g>
      <path d="m98 118 201-60v6l-201 60Z" fill="#6485a2"/>
      <path d="m143 127 201-60v7l-201 60Z" fill="#436683"/>
      <path d="m138 106 45 9v8m70-52 45 9v7" stroke={amber} strokeWidth="5"/>
      <path d="m98 118 45 9v7l-45-10Z" fill="#314e6b"/>
    </g>
  );
}

function Van() {
  return (
    <g strokeWidth="1.9" strokeLinejoin="round" strokeLinecap="round">
      <path d="m19 269 213-69 152 25-213 74Z" fill="#091a2b" stroke="none"/>
      <path d="m69 252 92 25 197-59v-37l-235 23Z" fill={dark} />
      <Wheel x={90} y={249} />
      <Wheel x={201} y={261} />
      <Wheel x={319} y={226} />
      {/* Крыша, правый борт и арки колёс */}
      <path d="M99 142q3-6 10-8l139-42q9-3 16-1l87 17q8 2 9 9l-161 46Z" fill="#557894"/>
      <path d="M155 279v-49l21-18 25-48q3-6 9-8l141-43q9-3 10 5v101l-16 5
        c-1-18-8-27-23-23q-26 7-28 38l-68 20q-4-29-24-24-23 5-27 38Z" fill={panel}/>
      <g transform="matrix(1 -.30 0 1 199 159)">
        <path d="M49 7h107v73H49Z" fill="#2a4865" stroke={edge}/>
        <path d="M45 2v102m-8 0V2m118 0v79M42 71h113M6 57h18" stroke={edge}/>
        <path d="M-19 76H161v8H-27Z" fill={amber} stroke="none"/>
        <path d="M20 97h79v10H24Z" fill={dark} stroke={edge}/>
        <path d="M8 7h21v40h-44L4 10Z" fill={dark}/>
        <path d="M16 9 4 46h8L24 9M-2 46 11 9H8L-5 46" fill="#335672" stroke="none" />
        <path d="M16 56h11" stroke={dark} strokeWidth="4"/>
        <path d="M157 61h5v20h-5Z" fill="#d87922" stroke={gold} />
        <path d="M58 14v48h88V14Z" fill="#1e3750" stroke="#5d7e9d" />
        <path d="M65 39h9m56 0h9" stroke={amber} strokeWidth="2" />
        <g transform="translate(80 16)" stroke="none"><LogoMark size={44} /></g>
      </g>
      <path d="M171 273q3-32 31-39 24-5 26 25m64-19q3-33 30-40 23-5 26 23" stroke={edge} strokeWidth="3"/>
      <path d="m157 268 13-4v8l-13 5m192-61 14-4v9l-14 3" fill={dark}/>
      {/* Лобовое стекло, капот и светотехника */}
      <path d="m99 142 106 20-29 50-100-19Z" fill="#7595ae"/>
      <path d="M103 149l93 18-21 39-92-17Z" fill={dark}/>
      <path d="M120 152 99 192l11 2 21-40m7 1-21 40 4 1 21-40" fill="#2f536e" stroke="none" />
      <path d="m94 187 38 3m8 6 29 4" stroke={edge} />
      <path d="m76 193 100 19-21 19-101-20Z" fill="#537695"/>
      <path d="m79 198 88 17-11 10-87-17Z" stroke={edge}/>
      <path d="M54 211l101 20v47L51 258Z" fill="#294965"/>
      <path d="m80 221 49 10-4 18-43-9Z" fill={dark}/>
      <path d="m86 227 36 7m-35-1 34 7" stroke={edge}/>
      <path d="m58 218 16 3 3 11-20-4Zm76 15 16 3v10l-19-4Z" fill="#ffc549" stroke={gold}/>
      <path d="M64 223l6 1m68 14 7 2" stroke="#fff4c4" strokeWidth="3"/>
      <path d="M50 242l106 21v16L50 258Z" fill={dark}/>
      <path d="m58 249 12 2m64 13 13 3" stroke={amber} strokeWidth="3"/>
      <path d="m90 254 26 5v7l-26-5Z" fill={edge} stroke="none"/>
      <path d="m83 184-9-3v-6m108 35 13 2v-7" />
      <path d="M68 165l11 2-1 13-11-2ZM188 191l16-5v16l-16 5Z" fill="#28425b"/>
      <Ladder />
    </g>
  );
}

function Destination() {
  return (
    <>
      <ellipse cx="474" cy="248" rx="40" ry="11" stroke="#b5853a" strokeWidth="1.5" />
      <ellipse className={styles.beacon} cx="474" cy="248" rx="33" ry="9" stroke={amber} strokeWidth="2" />
      <ellipse cx="474" cy="248" rx="16" ry="4" fill={copper} stroke={amber} />
      <g stroke={gold} strokeWidth="2">
        <path d="M474 245c-9-14-36-41-36-63a36 36 0 1 1 72 0c0 22-27 49-36 63Z" fill={copper} />
        <path d="M474 245c-9-14-36-41-36-63a33 36 0 1 1 66 0c0 22-21 49-30 63Z" fill={amber} />
        <path d="M447 177q3-17 20-22" stroke="#fff0b0" strokeWidth="3" strokeLinecap="round"/>
        <circle cx="471" cy="182" r="15" fill="#172c40" />
        <circle cx="471" cy="182" r="17" stroke={copper}/>
      </g>
    </>
  );
}

export function ServiceVan() {
  return (
    <svg aria-hidden className={styles.drawing} viewBox="0 0 600 330" fill="none" stroke="#afcbe2"
      strokeLinejoin="round">
      <g stroke="#61829f" strokeWidth="1" opacity=".85">
        <path d="M12 173 553 288M209 326l370-111m-251 105 267-80M6 255l354-108m-312 49 502 102M12 282l219 43M354 203l218 44" />
        <path d="M14 37h310m-310 82h567M39 54v209M191 4v315M314 14v295M528 33v248M37 307h546" strokeDasharray="5 7"/>
        <path d="M25 285v20m-10-10h20M303 38h22m-11-11v22m257 186v22m-11-11h22M357 57h28m-14-11v22" />
      </g>
      <Skyline />
      <Warehouse />
      <path d="m39 297 122 24 166-50 47 10 103-32" stroke="#162638" strokeWidth="8" />
      <path className={styles.route} d="m39 297 122 24 166-50 47 10 103-32" stroke={amber}
        strokeWidth="3.5" strokeDasharray="11 7" strokeLinejoin="round"/>
      <Van />
      <Destination />
    </svg>
  );
}
