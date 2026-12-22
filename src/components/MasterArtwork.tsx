import { LogoMark } from "./LogoMark";

/** Каска повёрнута козырьком влево. Тот же силуэт используется в галерее. */
export function Helmet({ steel = false }: { steel?: boolean }) {
  const edge = steel ? "#c4dbed" : "#ffd476";
  const light = steel ? "#799ab9" : "#ffbc32";
  const mid = steel ? "#526e8c" : "#e58a10";
  const dark = steel ? "#2a4762" : "#9b5012";
  const seam = steel ? "#19344d" : "#733813";
  return (
    <g stroke={edge} strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round">
      {/* Подвес и нижняя кромка */}
      <path d="M37 110Q91 141 174 111l-5 12q-19 20-67 20l-49-9Z" fill="#12263c" stroke="#90b0ca"/>
      <path d="M54 126q43 20 106-2l-4 9q-51 26-101 0Z" fill="#253e56" stroke="#86a4be"/>
      <path d="M87 133v9m10-8v10m10-10v10m10-11v10m10-11v9m10-11v9" stroke="#89a8bf"/>
      {/* Купол, теневая сторона и продольные рёбра */}
      <path d="M26 101Q31 14 110 11q78 1 77 91l-29 17-92 2Z" fill={light}/>
      <path d="M110 12q72 4 76 89l-41 19-43-4q7-76 8-104" fill={mid} stroke="none"/>
      <path d="M143 20q46 24 43 84l-52 15q40-36 9-99Z" fill={dark} stroke="none"/>
      <path d="M43 69Q51 44 66 36M39 81l1-4" stroke="#fff1b7" strokeWidth="3" fill="none"/>
      <path d="M63 42Q74 2 118 6l12 5Q87 12 77 46Z" fill={mid}/>
      <path d="M78 46Q92 6 130 11l-8 7Q94 17 85 43Z" fill={dark}/>
      <path d="M96 51Q111 10 144 15l10 6q-31-3-45 33Z" fill={light}/>
      <path d="M109 54q15-37 45-33l3 4q-27 4-41 30Z" fill={dark}/>
      <path d="M122 93q2-36 34-57l10 4q-25 16-28 50Z" fill={mid}/>
      <path d="M138 90q3-35 28-50l3 5q-18 17-22 43Z" fill={dark}/>
      {/* Логотип на передней части */}
      <g transform="matrix(.96 .09 -.13 1 57 53)" stroke="none">
        <path d="M0 5 18-2l18 7v24l-18 8-18-8Z" fill="#17283c"/>
        <g transform="translate(2 2)"><LogoMark size={32} /></g>
      </g>
      <path d="M30 90q58 23 153-5l7 10q-91 35-164 5Z" fill={mid} />
      <path d="M31 99q50 21 155-5" fill="none" stroke={seam}/>
      <path d="M30 99Q85 121 190 93l2 9q-11 13-38 15l-15-2-29 9-4 8-47 4Q13 134 4 121v-8Z" fill={dark}/>
      <path d="M29 98Q79 117 158 101l-14 8-18 3-7 12q-50 13-94 1Q7 121 4 113Z" fill={light}/>
      <path d="M29 99q18 17 78 13m-89 2q17 11 62 10" fill="none" stroke={mid} />
      <path d="M127 96l25-5-3 15-24 5Z" fill={seam}/>
      <path d="M131 99l16-3-1 6-16 3Z" fill={dark} />
      <path d="M158 94l22-6" fill="none" strokeWidth="3" stroke={seam}/>
    </g>
  );
}

export function MasterArtwork() {
  return (
    <svg viewBox="0 0 340 226" aria-hidden fill="none" stroke="#9bbbd6" strokeWidth="1.5" strokeLinejoin="round">
      <g stroke="#6688a6" strokeWidth="1" opacity=".8">
        <path d="M12 164 280 218M35 116l293 61M67 222l256-88M8 135l236-82" />
        <path d="M57 18v183M217 7v211M284 31v153M7 67h320M22 132h309M28 34 306 88" strokeDasharray="5 6" />
        <path d="M41 24h201M57 16v17m160-17v17M49 32l16-16m144 16 16-16M300 37v111m-7-81h14m-14 65h14" />
      </g>
      <path d="M20 169 184 102 326 154 173 218Z" stroke="none" fill="#0c1a29" opacity=".7"/>
      {/* Лист с разрезом шахты и линиями размеров */}
      <g transform="matrix(1 .26 -.82 .39 130 96)">
        <path d="M-1 9h190v172H-1Z" fill="#2a4563"/>
        <path d="M0 0h190v173H0Z" fill="#345673" />
        <path d="M6 6h178v161H6ZM117 138h67m-67 0v29m44-28v28m-43-20h43m-43 9h66" />
        <path d="M22 26h87v118H22ZM27 26v118m77-118v118M27 79h77m-77-5h77M27 26l77 48m0-48L27 74m0 5 77 65M27 144l77-65M38 104h53v29H38Z"/>
        <path d="M16 19v134m98-134v134M11 149h111M14 23h104M125 23h48v88h-48Zm-4 94h58m-58 6h58m-58 6h35" strokeWidth="1"/>
      </g>
      {/* Рулон и торец бумаги */}
      <g transform="translate(154 176) rotate(-23)">
        <path d="M0-15h166a13 15 0 0 1 0 30H0Z" fill="#5a7899"/>
        <path d="M0-13h166l9 5H0Z" fill="#98b9d1"/>
        <path d="M0 4h178l-9 10H0Z" fill="#31506d" stroke="none" />
        <path d="M34-15q14 15 0 30h12q14-15 0-30Z" fill="#d88a21" stroke="#ffca59"/>
        <ellipse rx="12" ry="15" fill="#16293a"/>
        <path d="M-8 11Q7 18 7 0T-7-7Q-12 6 0 6T-1-3" />
      </g>
      <path d="M38 138q82-21 197 1l-1 9q-134 48-196-10Z" fill="#0c2036" stroke="none" opacity=".8" />
      <g transform="translate(32 13) scale(1.05)"><Helmet /></g>
      {/* Карандаш на чертеже */}
      <g transform="translate(147 209) rotate(-22)">
        <path d="M0 0l19-5h135v10H19Z" fill="#d88920" stroke="#ffcc66"/>
        <path d="M19-4h128" stroke="#ffce6b" strokeWidth="3"/>
        <path d="M0 0l18-5 3 3-4 3 2 4Z" fill="#f3d9a8" stroke="none"/>
        <path d="M0 0l7-2v4Z" fill="#14273b" stroke="none"/>
        <path d="M146-5h10v10h-10Z" fill="#4e6981" />
      </g>
    </svg>
  );
}

const details = {
  tools: (
    <>
      <path d="M11 9h26a15 15 0 0 1 0 30H11Z" fill="#345472"/>
      <path d="M20 14h23M20 19h27M20 24h28M20 29h27M20 34h24M21 9V4h15v5"/>
      <ellipse cx="14" cy="24" rx="12" ry="15" fill="#243f58" />
      <ellipse cx="14" cy="24" rx="7" ry="10" />
      <path d="M5 21h10a3 3 0 0 1 0 6H5a3 3 0 0 1 0-6Z" fill="#718fab" />
      <path d="M26 44 45 24q-2-13 12-14l-7 8 5 5 8-8q0 13-13 14L32 50q-10 3-6-6Z" fill="#ae6519" stroke="#ffbf3e" strokeWidth="2"/>
      <path d="M30 46 47 28" stroke="#ffbf3e"/>
    </>
  ),
  team: (
    <>
      <g transform="translate(1 5) scale(.19)"><Helmet steel /></g>
      <g transform="translate(26 11) scale(.195)"><Helmet /></g>
      <path d="M4 45h28m4 0h21" stroke="#6888a4"/>
    </>
  ),
  contract: (
    <>
      <path d="M20 4h23l9 9v32H20Z" fill="#38536e"/>
      <path d="M12 9h24l10 10v31H12Z" fill="#203d57"/>
      <path d="M36 9v11h10M18 18h11m-11 6h22m-22 6h12m-12 12 5-6 2 6 3-3 3 2" />
      <path d="m41 41-3 10 6-3 4 5 3-12" fill="#ac6616" stroke="#ffbf3e"/>
      <circle cx="46" cy="35" r="10" fill="#513b22" stroke="#ffbf3e" strokeWidth="2"/>
      <path d="m41 35 4 4 6-8" stroke="#ffbf3e" strokeWidth="2.5"/>
    </>
  ),
};

export function MasterDetail({ icon }: { icon: keyof typeof details }) {
  return (
    <svg aria-hidden viewBox="0 0 66 56" fill="none" stroke="#b5cfe4" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">
      {details[icon]}
    </svg>
  );
}
