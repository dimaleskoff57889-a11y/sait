import type { WorkKind } from "@/content/site";
import styles from "./ServicesShaft.module.css";

const panel = "#385771";
const edge = "#789ab7";
const dark = "#14273b";
const gold = "#ffb31c";
const copper = "#995c16";

/** Небольшие сцены на перекрытиях разреза здания. */
export function ServiceArtwork({ kind }: { kind: WorkKind }) {
  return (
    <svg aria-hidden className={styles.art} viewBox="0 0 220 140"
      fill="none" stroke="#adcae3" strokeWidth="1.45" strokeLinejoin="round" strokeLinecap="round">
      <path d="M5 129h210m-185 6h71m22 0h62M25 14v112m170-112v112M15 30h190"
        stroke="#597897" strokeWidth=".8" strokeDasharray="5 6" />
      {kind === "монтаж" && <Rigging />}
      {kind === "модернизация" && <ControlBox />}
      {kind === "ремонт" && <Repair />}
      {kind === "обслуживание" && <Inspection />}
    </svg>
  );
}

function Rigging() {
  return (
    <>
      <path d="M31 128V17h9v111H31Zm149 0V17h9v111h-9Z" fill={panel} />
      <path d="M35 21v105m150-105v105M40 43l25-25m-25 31 31-31m109 25-25-25m25 31-31-31" stroke={edge} />
      <path d="M21 13h178v12H21Zm5 109h19v6H26zm149 0h19v6h-19Z" fill={panel}/>
      <path d="M21 16h178m-178 6h178M31 34h9m140 0h9M31 99h9m140 0h9" stroke={edge} />
      <path d="M84 23h51v7H84z" fill={dark}/>
      <path d="M89 30h42v13l-9 7H98l-9-7Z" stroke={gold} fill={copper}/>
      <path d="m93 39 5-6m-1 12 10-12m-1 13 10-13m0 13 10-13" stroke={gold} strokeWidth="4" />
      <path className={styles.cables} d="M107 50v12m6-12v12" />
      <g className={styles.sling}>
        <path d="M105 61h10v6h-10z" fill={panel} />
        <path d="M110 67c0 3-5 3-5 7a5 5 0 0 0 10 0" stroke={gold} strokeWidth="3" />
        <path d="M67 98 110 79 153 98" />
        <path d="M52 96h116v14H52zm0 3h116m-116 8h116" fill={panel} />
        <path d="M63 96v14m7-14v14m80-14v14m7-14v14" stroke={gold} strokeWidth="3" />
      </g>
      <path d="M52 122h79v6H52zm5-6h69v6H57Z" fill="#29435b" stroke={edge} />
      <path d="M151 127v-8h14v8m-20 1h26" stroke={gold} strokeWidth="2"/>
    </>
  );
}

function ControlBox() {
  return (
    <>
      <path d="M70 18 98 7h94v109l-28 11H70Z" fill="#243f58" />
      <path d="m70 18 28-11h94l-28 11Z" fill="#52738d"/>
      <path d="M164 18v109m6-33 16-6m-16 11 16-6m-16 11 16-6m-16 11 16-6" />
      <path d="M76 25h81v96H76z" fill={dark} />
      <path d="M81 47h71v5H81Zm0 40h71v5H81Zm0 19h71v6H81Z" stroke={edge} fill={panel} />
      <path d="M86 46V30h58v11m-34 6v13h35v43h-10v6m-52-54v41h47v11m-25-9V78" stroke={gold}/>
      {[88,102,116,130].map(x => <g key={x}>
        <path d={`M${x} 37h11v18h-11Z`} fill={panel} />
        <path d={`M${x+3} 42h5`} stroke={gold} strokeWidth="3" />
        <path d={`M${x+5} 49v2`} strokeWidth="2" />
      </g>)}
      <path d="M90 64h21v25H90Zm28 3h20v22h-20Z" fill={panel} />
      <path d="M95 70h10m-10 5h10m-10 5h10m19 2V71m5 11V71m4 11V71" stroke={edge}/>
      <path d="M89 105v7m9-7v7m9-7v7m9-7v7m9-7v7m9-7v7m9-7v7"/>
      <path d="M70 18 29 32v95h41Z" fill={panel}/>
      <path d="M64 26 34 36v83h30Z" fill="#233c54" stroke={edge} />
      <path d="m39 44 20-5v11l-20 5Z" fill={dark}/>
      {[41,49,57].map(x => <circle key={x} className={styles.led} cx={x} cy={68-x*.15} r="2.4" fill={gold} stroke="none"/>)}
      <path d="M52 76 41 92h7l-2 12 12-17h-8Z" stroke={gold} fill={gold}/>
      <path d="M25 76v12" strokeWidth="3"/>
    </>
  );
}

function Repair() {
  return (
    <>
      <path d="M53 109h117v14H53Zm11-10h18v12H64Zm73 0h18v12h-18Z" fill={panel}/>
      <path d="M70 40h72c36 0 36 66 0 66H70Z" fill={panel} />
      <path d="M89 46h58M94 54h57M96 62h58M97 70h58M97 78h57M94 86h57M89 94h58" stroke={edge} strokeWidth="2.5"/>
      <path d="M86 40V26l12-6h37v14l-11 6Zm0-14h38l11-6m-11 6v14" fill="#496783" />
      <ellipse cx="70" cy="73" rx="33" ry="36" fill="#263e55"/>
      <ellipse cx="70" cy="73" rx="26" ry="29" fill={dark} stroke={gold} />
      {Array.from({ length: 10 }, (_, i) =>
        <path key={i} d="M68 47h4l3 14-9 1Z" transform={`rotate(${i * 36} 70 73)`} fill={panel} stroke={edge} />
      )}
      <circle cx="70" cy="73" r="13" fill={panel}/>
      <path d="M52 66h18a7 7 0 0 1 0 14H52Z" fill="#819fbc"/>
      <circle cx="52" cy="73" r="7" fill="#2b4964" />
      <g className={styles.spanner}>
        <path d="M174 35a20 20 0 0 0-13 25l-49 51a9 9 0 1 0 13 12l49-52a20 20 0 0 0 23-25l-14 14-11-3-3-11 11-12Z"
          fill="#bd7115" stroke={gold} strokeWidth="2"/>
        <path d="m128 106 40-42" stroke="#ffce6b" strokeWidth="3" />
        <circle cx="119" cy="117" r="4" fill={dark} stroke={gold} />
      </g>
      <path d="M35 116h10l6 6-5 6H35l-5-6Zm23 3h10v9H58Zm18 0h10v9H76Z" fill={panel}/>
    </>
  );
}

function Inspection() {
  return (
    <>
      <g transform="translate(40 14) skewX(-5)">
        <rect y="6" width="79" height="108" rx="5" fill={panel}/>
        <path d="M7 14h65v93H7Z" fill="#20354b" />
        <path d="M23 18V4h10c0-10 14-10 14 0h10v14Z" fill="#4a6986" />
        {[30,51,72].map(y => <g key={y} transform={`translate(15 ${y})`}>
          <path d="M0 0h11v11H0Z" stroke={edge}/>
          <path d="M20 2h29M20 9h20" />
          <path className={styles.check} pathLength="1" d="m1 4 5 5 9-12" stroke={gold} strokeWidth="2.8" />
        </g>)}
        <path d="M16 95h36" stroke={edge} />
      </g>
      {/* Мультиметр и щупы */}
      <path d="M117 111c-23 0-49 17 7 17h57q17 0 9-22l-5-16" stroke={gold}/>
      <path d="M138 113c0 17 43 14 37-3l-5-14" stroke="#8baecf" />
      <g transform="translate(111 38) skewX(-6)">
        <rect width="57" height="86" rx="6" stroke={gold} fill={copper} strokeWidth="2"/>
        <rect x="5" y="6" width="47" height="75" rx="3" fill={dark} stroke={gold}/>
        <path d="M11 12h35v17H11Z" fill="#507389" />
        <path d="M14 22h7l3-6 5 10 4-6h10" stroke={gold}/>
        <circle cx="28" cy="51" r="15" stroke={edge} fill={panel}/>
        <path d="m23 59 10-16" stroke={gold} strokeWidth="5"/>
        <circle cx="18" cy="73" r="3" />
        <circle cx="39" cy="73" r="3" stroke={gold}/>
      </g>
      <path d="M158 44l9 54m5-59 12 53" />
      <path d="m162 63 6 36m9-40 7 35" strokeWidth="6" stroke="#6688a6" />
      <path d="m177 59 7 35" strokeWidth="5" stroke={gold} />
    </>
  );
}
