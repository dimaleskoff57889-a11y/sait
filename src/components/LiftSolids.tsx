import type { ReactNode } from "react";

const steel = "#385774";
const light = "#597996";
const deep = "#102235";

type BoxProps = {
  x: number; y: number; w: number; h: number; depth: number;
  face?: string; side?: string; top?: string;
  children?: ReactNode; flank?: ReactNode;
};

// x,y — нижний левый угол фасада, вложенные детали — от его верха.
export function Box({ x, y, w, h, depth, face = steel, side = deep, top = light, children, flank }: BoxProps) {
  const rise = depth * .36;
  const drop = w * .18;
  return (
    <g transform={`translate(${x} ${y-h})`}>
      <path d={`M0 0l${depth} ${-rise} ${w} ${drop} ${-depth} ${rise}Z`} fill={top} />
      <g transform={`translate(${w} ${drop}) matrix(1 -.36 0 1 0 0)`}>
        <rect width={depth} height={h} fill={side} />
        {flank}
      </g>
      <g transform="matrix(1 .18 0 1 0 0)">
        <rect width={w} height={h} fill={face} />
        {children}
      </g>
    </g>
  );
}

export function Crate({ x, y, w, h, depth }: BoxProps) {
  return (
    <Box x={x} y={y} w={w} h={h} depth={depth} face="#ad6e27" top="#ffbf52" side="#694221"
      flank={<path d={`M${depth*.35} 2v${h-4}M${depth*.8} 2v${h-4}`} stroke="#d39852" />}>
      <rect x={w*.4} width={w*.2} height={h*.3} fill="#744015" stroke="none" />
      <path d={`M5 ${h-6}h11m-11-3h11`} stroke="#ffd681" strokeWidth="1.5" />
    </Box>
  );
}
