import { Helmet } from "./MasterArtwork";
import { LiftIllustration } from "./LiftIllustration";
import { ServiceArtwork } from "./ServiceArtwork";
import styles from "./About.module.css";

export type DeckArtKind = "brigade" | "lift" | "install" | "cabinet";

/** Чертежи занимают места будущих фотографий с теми же подписями. */
export function DeckArt({ kind }: { kind: DeckArtKind }) {
  return (
    <div className={styles.art} aria-hidden>
      {kind === "lift" ? <LiftIllustration /> : kind === "brigade" ? (
        <svg viewBox="0 0 320 245" fill="none">
          <g stroke="#6b89a5" strokeWidth="1.25">
            <path d="M7 217H313M47 227H189M205 227H266M15 100H305"/>
            <path d="M27 29V235M160 12V235M295 29V235M8 45H313M8 157H313" strokeDasharray="5 6" />
            <path d="M18 45h18M27 36v18M283 45h20m-8-9v18"/>
          </g>
          <g transform="translate(13 45) scale(.8)"><Helmet steel /></g>
          <g transform="translate(152 42) scale(.8)"><Helmet steel /></g>
          <g transform="translate(55 69)"><Helmet /></g>
        </svg>
      ) : <ServiceArtwork kind={kind === "install" ? "монтаж" : "модернизация"} />}
    </div>
  );
}
