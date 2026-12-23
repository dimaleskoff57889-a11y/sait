import styles from "./Footer.module.css";

/** Фасад цеха с пристенным подъёмником. Груз движется вместе со стрелкой «Наверх». */
export function Workshop() {
  const panel = "#1c354c";
  const dark = "#0e1e2d";
  const blue = "#496c89";
  const signal = "#ffb31c";
  return (
    <svg className={styles.workshop} aria-hidden viewBox="0 0 340 102" fill="none"
      stroke="#7296b3" strokeWidth="1.25" strokeLinejoin="round">
      {/* Дальние корпуса, трубы и монтажные оси */}
      <g stroke={blue}>
        <path d="M3 42h329M12 73h316M23 18v81M120 4v95M207 5v94M319 29v70" strokeDasharray="4 5" />
        <path d="M8 87V62h25V48h17m31-7V28h19v12m-12-5h8M216 48V33h38v25
          m-28-25V18h21v15m-17-10h13m-13 5h13M298 79V51h22v20h13v17" />
        <path d="M61 49V16h10v33M48 53V28h8v20m1-32h18m-30 12h14M273 61V11h10v55m4-2V23h9v42M270 11h16m-2 12h15" fill={panel} />
        <path d="M62 23h8m-8 5h8m204-10h8m-8 5h8m6 7h7" stroke="#cea04a" strokeWidth="2.6" />
        <path d="M20 88h308M2 96h333M28 11h10m-5-5v10m270 17h12m-6-6v12" />
      </g>
      {/* Склад с погрузочными воротами */}
      <path d="M19 97V59l48-21 49 21v38Z" fill={panel} />
      <path d="m15 60 52-23 51 22M19 64l48-21 47 20M24 64h86m-86 5h85M24 70v27m81-27v27" />
      <path d="M29 97V75h30v22m10 0V75h30v22" fill={dark}/>
      <path d="M34 79h20m-20 5h20m-20 5h20m20-10h20m-20 5h20m-20 5h20M54 57l13-6 13 6Z" stroke={blue}/>
      <path d="M26 96v-6m36 6v-6m4 6v-6m36 6v-6m-65-9h9m26 0h9" stroke={signal} strokeWidth="2.2" />
      {/* Главный корпус и окна цеха */}
      <path d="M111 97V28h106v69Zm-4-75h114v6H107Z" fill={panel}/>
      <path d="M117 22v-8h14v8m62 0v-8h12v8m-92-8h22m55 0h18m-75 7v-5h64" />
      <path d="M111 55h106m-106 5h106m-106 28h106" stroke={blue} />
      {[118, 189].map(x => (
        <g key={x} transform={`translate(${x} 34)`}>
          <path d="M0 0h20v15H0Zm0 31h20v15H0Z" fill={dark} />
          <path d="M0 7h20M10 0v15m0 16v15M0 38h20" stroke={blue}/>
          <path d="M2 11h6m4 31h6" stroke="#ba893f" strokeWidth="4"/>
        </g>
      ))}
      <path d="M217 97V66l34-20v20l34-20v20l31-18v49Z" fill={panel} />
      <path d="M217 71h99m-99 17h99M219 66h32m2 0h32m2 0h29M230 64l17-10v10m17 0 17-10v10m16 0 15-9v9" stroke={blue} />
      {[223,255,287].map(x => (
        <path key={x} transform={`translate(${x} 75)`} d="M0 0h24v9H0Zm8 0v9m8-9v9" fill={dark}/>
      ))}
      <path d="M257 79h4m36 0h4" stroke="#ba893f" strokeWidth="4" />
      {/* Шахта, тросы и подвижная платформа */}
      <path d="M143 97V12h42v85Z" fill={dark} />
      <path d="M148 16v81m32 0V16m-37 12h42m-42 29h42m-42 29h42M154 9h20v7h-20Z" stroke={blue}/>
      <path d="M140 11h48v5h-48Z" fill={panel} />
      <path d="M145 13.5h11m16 0h11" stroke={signal} strokeWidth="2" />
      <path className={styles.ropes} d="M151 16v52m26-52v52" />
      <g className={styles.platform}>
        <path d="M151 90V68h26v22M151 86h26" fill={panel} />
        <path d="M154 86V74h12v12Zm12 0V76h8v10Z" fill="#995c19" stroke="#ffca62" />
        <path d="M160 75v4m10-2v3" stroke={signal} strokeWidth="2.5" />
        <path d="M145 89h38v5h-38Z" fill={signal} stroke={signal} />
        <path d="m150 94 4-5m3 5 4-5m3 5 4-5m3 5 4-5m3 5 4-5" stroke={dark} strokeWidth="3" />
      </g>
      <path d="M0 97h340M18 101h94m6 0h79m18 0h105" stroke={blue} />
    </svg>
  );
}
