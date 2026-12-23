import { LogoMark } from "@/components/LogoMark";
import styles from "./Privacy.module.css";

const panel = "#385874";
const edge = "#84a9c8";
const navy = "#142a40";
const gold = "#ffb31c";
const light = "#ffda83";

function Clipboard() {
  return (
    <g transform="matrix(1 .145 -.115 1 112 22)" strokeWidth="2">
      {/* Толщина планшета и загнутый край листа */}
      <path d="M5 0 17-6h171q7 0 7 8v207q0 7-5 10l-13 8Z" fill="#466a8a" />
      <rect width="183" height="228" rx="8" fill={panel} />
      <rect x="6" y="6" width="171" height="216" rx="4" stroke={edge}/>
      <path d="M16 16h123l28 28v167H16Z" fill="#213f59" />
      <path d="M139 16v28h28Z" fill="#7295b3" />
      <path d="M12 12 21 7m158-4 12-6m-8 15 12-6m-12 180 12-6" stroke={edge} />
      <path d="M51 12V3q0-5 5-5h19a16 16 0 0 1 32 0h19q5 0 5 5v9Z" fill={navy} />
      <circle cx="91" cy="-3" r="5" fill={panel} />
      <rect x="49" y="10" width="84" height="17" rx="3" fill="#9f610e" stroke={light} />
      <path d="M51 12h78v9H51Z" fill={gold} stroke="none" />
      <path d="M64 17h54" stroke="#975615" strokeLinecap="round" />
      <g transform="translate(30 41)" stroke="none"><LogoMark size={39} /></g>
      <path d="M79 54h57m-57 11h45" strokeWidth="4" />
      <path d="M31 88h119M31 177h114" stroke={edge} />
      {[100, 126, 152].map((y, i) => (
        <g key={y} transform={`translate(32 ${y})`}>
          <rect y="1" width="14" height="14" rx="1" fill={navy} />
          <path d="m3 7 5 5 10-13" stroke={gold} strokeWidth="3" />
          <path d="M27 4h80" />
          <path d={`M27 12h${[48, 69, 53][i]}`} stroke={edge} />
        </g>
      ))}
      <path d="M31 198h81" stroke={edge} strokeDasharray="4 4" />
      <path d="M36 197q30-29 12 1 24-19 14-1 9-7 11-2t23-4" stroke={gold} />
    </g>
  );
}

function Shield() {
  const shape = "M0-83Q32-61 73-58v61Q70 58 0 91-70 58-73 3v-61Q-32-61 0-83Z";
  return (
    <g transform="translate(302 176) skewY(-9)" strokeWidth="2.2">
      <path d={shape} transform="translate(11 4)" fill="#11253a" />
      <path d={shape} fill="#527695" />
      <path d={shape} transform="scale(.913)" fill="#253f59" />
      <path d="M0-75Q29-56 66-52v55Q63 52 0 82Z" fill="#193148" stroke="none" />
      <path d={shape} transform="scale(.8)" stroke={gold} strokeWidth="3.5"/>
      {/* Скоба и замок с латунной лицевой панелью */}
      <path d="M-23-8v-13a23 23 0 0 1 46 0v13" stroke="#143049" strokeWidth="15" />
      <path d="M-23-8v-13a23 23 0 0 1 46 0v13" stroke="#b3cde2" strokeWidth="9" />
      <path d="M-26-12v-9a26 26 0 0 1 37-23" stroke="#edf6ff" />
      <rect x="-31" y="-10" width="70" height="55" rx="7" fill="#a45b11" stroke={gold} />
      <rect x="-35" y="-14" width="70" height="55" rx="7" fill={gold} stroke={light} />
      <path d="M-30-2v-4q0-3 4-3h53" stroke="#ffe8b9" strokeLinecap="round" />
      <path d="M-4 15a9 9 0 1 1 8 0l2 13H-6Z" fill={navy} stroke="#b46510" />
      <path d="M-27 28h10m-10 5h10M17 28h10m-10 5h10" stroke="#be7014" />
    </g>
  );
}

export function PolicyDrawing() {
  return (
    <svg aria-hidden className={styles.art} viewBox="0 0 450 310" fill="none"
      stroke="#b3d0e9" strokeLinejoin="round">
      <g stroke="#6186a6" strokeWidth="1.25">
        <circle cx="223" cy="155" r="139" strokeDasharray="6 8" />
        <path d="M67 154a156 156 0 0 1 60-123m222 35a152 152 0 0 1 20 146M30 263l251 42m-95-4 231-58" />
        <path d="M20 52h383M43 235h392M69 30v248M351 24v247M404 62v214M20 148h411" strokeDasharray="6 7"/>
        <path d="M26 52h29M40 38v28m298-14h26m-13-13v26m40 170h26m-13-13v26M53 235h32m-16-16v32" strokeWidth="2"/>
        <path d="M31 104v94m-6-88 12-12m-12 106 12-12m348-107h32m-32 106h32m-20-102 14-9m-14 116 14-9"/>
      </g>
      {/* Опорная площадка и сигнальная разметка */}
      <path d="m44 255 148-36 209 33-147 47Z" fill="#0d1d2c" stroke="none" opacity=".8" />
      <g strokeWidth="1.8">
        <path d="m61 238 147-33 190 34-146 41Z" fill="#355573" />
        <path d="M252 280v12l146-41v-12Z" fill={navy} />
        <path d="M61 238v12l191 42v-12Z" fill={navy} />
        <path d="M260 284l129-36" stroke={gold} strokeWidth="4" />
        <g transform="matrix(1 .22 0 1 64 240)" fill={gold} stroke="none">
          {Array.from({ length: 10 }, (_, i) =>
            <path key={i} d={`M${i * 18 + 7} 0h9l-6 9H${i * 18 + 1}Z`} />)}
        </g>
      </g>
      <Clipboard />
      <Shield />
    </svg>
  );
}
