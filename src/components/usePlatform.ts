import { useEffect, useRef, useState } from "react";
import { travel } from "./LiftIllustration";

type Floor = 1 | 2;
type Control = { call: (floor: Floor) => void; toggle: () => void };

/** Барабан вращается синхронно с платформой. При смене направления тросы и рама
 * продолжают движение с текущей высоты, даже во время поездки. */
export function usePlatform() {
  const cabin = useRef<SVGGElement>(null);
  const drum = useRef<SVGGElement>(null);
  const control = useRef<Control | null>(null);
  const [floor, setFloor] = useState<Floor>(1);
  const [auto, setAuto] = useState(true);
  const [moving, setMoving] = useState(false);

  useEffect(() => {
    const node = cabin.current!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const duration = 3400;
    const timing = { duration, fill: "both", easing: "cubic-bezier(.44,0,.56,1)" } as const;
    const animation = node.animate({ transform: ["translateY(0)", `translateY(-${travel}px)`] }, timing);
    const rotation = drum.current!.animate({ transform: ["rotate(0rad)", `rotate(${travel/20}rad)`] }, timing);
    const motions = [animation, rotation];
    const pause = () => motions.forEach(m => m.pause());
    const play = () => motions.forEach(m => m.play());
    function seek(time: number) {
      pause();
      for (const motion of motions) motion.currentTime = time;
    }
    seek(0);
    let goal: Floor = 1;
    let automatic = true;
    let running = false;
    let visible = false;
    let timer: number | undefined;

    function waitAtFloor() {
      window.clearTimeout(timer);
      if (visible && automatic && !reduced.matches) {
        timer = window.setTimeout(() => go(goal === 1 ? 2 : 1), 2300);
      }
    }

    function go(to: Floor) {
      window.clearTimeout(timer);
      goal = to;
      setFloor(to);
      const end = to === 1 ? 0 : duration;
      running = !reduced.matches && animation.currentTime !== end;
      setMoving(running && visible);
      if (!running) {
        seek(end);
        waitAtFloor();
        return;
      }
      for (const motion of motions) motion.playbackRate = to === 2 ? 1 : -1;
      if (visible) play();
    }

    animation.onfinish = () => {
      if (animation.playState !== "finished") return;
      running = false;
      setMoving(false);
      waitAtFloor();
    };

    function sync() {
      window.clearTimeout(timer);
      if (reduced.matches) go(goal);
      else if (!visible || !running) {
        pause();
        setMoving(false);
        waitAtFloor();
      } else {
        play();
        setMoving(true);
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(node.ownerSVGElement!);
    reduced.addEventListener("change", sync);

    control.current = {
      call(to) {
        automatic = false;
        setAuto(false);
        go(to);
      },
      toggle() {
        automatic = !automatic;
        setAuto(automatic);
        if (!automatic) {
          window.clearTimeout(timer);
          pause();
          running = false;
          setMoving(false);
        } else {
          const time = animation.currentTime;
          go(time === duration ? 1 : time === 0 ? 2 : goal);
        }
      },
    };
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", sync);
      animation.onfinish = null;
      for (const motion of motions) motion.cancel();
      window.clearTimeout(timer);
      control.current = null;
    };
  }, []);

  return { cabin, drum, control, floor, auto, moving };
}
