import { ChevronDown, ChevronUp } from "lucide-react";
import type { Ref } from "react";
import styles from "./ServicesShaft.module.css";

type LiftProps = {
  bodyRef: Ref<HTMLDivElement>;
  cabinRef: Ref<HTMLDivElement>;
  stop?: number;
  floor: number;
  direction: "up" | "down" | null;
  duration: number;
};

/** Барабан поворачивается вместе с ходом площадки. */
export function ServiceLift({ bodyRef, cabinRef, stop, floor, direction, duration }: LiftProps) {
  const transit = { transitionDuration: `${duration}ms` };
  return (
    <div className={styles.lift} aria-hidden data-running={direction !== null}>
      <svg className={styles.machine} viewBox="0 0 200 94" fill="none" stroke="#a8c5de"
        strokeWidth="1.25" strokeLinejoin="round" preserveAspectRatio="xMidYMax meet">
        {/* Верхняя обвязка, опоры и раскосы */}
        <path d="M5 22h190v70H5Z" fill="#16293a" stroke="#48647d" />
        <path d="M4 62 47 19M196 62l-43-43M10 62l43-43m137 43-43-43" stroke="#57758e" />
        <path d="M3 19h8v68H3zm186 0h8v68h-8z" fill="#35516a" />
        <path d="m1 14 14-7h183v9l-12 8H1Z" fill="#38536d" />
        <path d="M1 14h185l12-7m-12 7v10M2 20h184" />
        <path d="M13 17h4m153 0h4" strokeWidth="2" />
        <path d="M22 75h55v8H22zm9-7h38v7H31Z" fill="#536d85" />
        {/* Привод и передача */}
        <path d="M29 40h31l9 6v20l-8 6H29l-7-7V46Z" fill="#35536f" />
        <path d="M29 40v32m6-29v26m6-26v26m6-26v26m6-26v26m6-26v26" />
        <path d="M37 33h19v7H37ZM69 49h17v14H69Z" fill="#668199"/>
        <path d="M75 48v16m5-16v16" stroke="#ffb31c" strokeWidth="2"/>
        <path d="M103 35h9a22 22 0 1 1 0 44h-9" fill="#304962"/>
        <path d="m114 38 6 1m-4 4 9 2m-5 5 9 1m-9 5h11m-12 6h11m-13 6 10-1m-16 8 11-2" stroke="#7999b4"/>
        <circle cx="100" cy="57" r="22" fill="#142538"/>
        <circle cx="100" cy="57" r="17" fill="#334f69"/>
        <g className={styles.drum}
          style={{ ...transit, transform: `rotate(${(stop ?? 0) / 22}rad)` }}>
          <path d="M100 40v34M83 57h34" strokeWidth="3" />
          <circle cx="100" cy="57" r="7" fill="#15273a" />
          <circle cx="100" cy="57" r="3" fill="#6e8fa7" />
          <circle cx="100" cy="45" r="2" fill="#ffb31c" stroke="none" />
        </g>
        <path d="M96 79v15m8-15v15" />
        {/* Шкаф и кабель-канал */}
        <path d="M137 49h-5V28H46v5m110 42v6h-37" stroke="#de9d38" />
        <path d="M137 33h38l7-3v40l-7 5h-38Z" fill="#20354b" />
        <path d="M137 33h38v42h-38Zm0 17h38" fill="#395771" />
        <path d="M142 39h15v6h-15Z" fill="#132438" />
        <circle className={styles.light} cx="166" cy="42" r="3" stroke="none" fill="#ffc554" />
        <path d="M157 53 150 63h6l-2 9 9-12h-6Z" fill="#ffb31c" stroke="none" />
        <path d="M2 84h196v9H2Z" fill="#375169" />
        <path d="M3 89h194" stroke="#14293b" strokeWidth="3" />
        <path d="M90 84h20v10H90Z" fill="#142639" />
        <path d="M96 84v10m8-10v10" />
      </svg>
      <div className={styles.runway} ref={bodyRef}>
        <div className={styles.mesh} />
        <div className={styles.guides} />
        <svg className={styles.buffers} viewBox="0 0 200 44" fill="none" stroke="#88a8c3" strokeWidth="2">
          {[42,158].map(x => (
            <g key={x} transform={`translate(${x} 3)`} strokeLinejoin="round">
              <path d="M-14 3h28v5h-28zm0 28h28v5h-28Z" fill="#354d66" />
              <path d="M0 8l-10 4 20 4-20 4 20 4-20 4 10 3" />
            </g>
          ))}
          <path d="M0 39h200" strokeWidth="6" stroke="#4f6a82" />
        </svg>
        <div ref={cabinRef} className={`shaft-cabin ${styles.cabin}`}
          style={{ ...transit, transform: `translateY(calc(${stop ?? 0}px - 100%))`, opacity: stop === undefined ? 0 : 1 }}>
          <svg className={styles.car} viewBox="0 0 174 143" stroke="#abc8e2" fill="none" strokeLinejoin="round" strokeWidth="1.5">
            <path d="M10 12 29 3h133v124H10Z" fill="#182d42" />
            <path d="M28 15v103h128M16 125l13-8" stroke="#5a7b98" />
            <path d="M30 7h126v109H30Z" stroke="#425f79" fill="#233e56" />
            <path d="m30 7 125 109M155 7 30 116M30 13l118 103M155 13 36 116" stroke="#4f6a84" />
            <path d="M12 128 30 116h130v12Z" fill="#405e75" />
            {/* Груз на поддоне */}
            {[[30,78,42],[74,78,42],[53,46,32]].map(([x,y,h]) => (
              <g key={x} transform={`translate(${x} ${y})`} stroke="#ffcf83" strokeWidth="1">
                <path d={`M0 0l14-6h43v${h}l-14 6H0Z`} fill="#774519" />
                <path d={`M0 0h43v${h}H0Z`} fill="#ad6b22" />
                <path d="M0 0l14-6h43L43 0Z" fill="#e69f41" />
                <path d="m16 0 14-6h10L26 0v11H16Z" fill="#75401b" stroke="none" />
                <path d={`M5 ${h-9}h13m-13 4h8`} />
              </g>
            ))}
            <path d="M27 120h94v4H27Zm2 5h14m24 0h14m24 0h14" fill="#485f74" strokeWidth="2"/>
            {/* Подвижная рама, башмаки и ограждение платформы */}
            <path d="M65 2h44v8H65Z" fill="#5b7590" />
            <path d="M8 128V9h158v119h-10V19H18v109Z" fill="#3c5a73" />
            <path d="M13 124V14h148v110" stroke="#7495b1" />
            <path d="M3 21h6v17H3zm162 0h6v17h-6zM3 103h6v17H3zm162 0h6v17h-6z" fill="#91b1ca" />
            <path d="M8 111h158M8 117h158" stroke="#536b81" />
            <path d="M8 111h158" stroke="#bacfe0" strokeWidth="2.5" />
            <path d="M6 127h162v15H6Z" fill="#142333" />
            <path d="M8 128h158" stroke="#ffb31c" strokeWidth="2" />
            {Array.from({ length: 10 }, (_, i) =>
              <path key={i} d={`M${8+i*15} 141l8-12h8l-8 12Z`} fill="#ffb31c" stroke="none" />
            )}
          </svg>
          <span className={styles.display}>
            {direction === "up" ? <ChevronUp /> : direction === "down" ? <ChevronDown /> : floor}
          </span>
        </div>
      </div>
    </div>
  );
}
