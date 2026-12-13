import { useState } from 'react';
import { cn } from './utils';

export type KnobProps = {
  val: number;
  min?: number;
  max?: number;
  caption?: string;
  onChange?: (val: number) => void;
};

type PointerDownState = {
  val0: number;
  y0: number;
}

export function Knob(props: KnobProps) {
  const { val, min = 0, max = 1, caption = 'Unknown', onChange } = props;
  const ro = 99;
  const ri = 70;
  const pi = Math.PI;
  const [ptr, setPtr] = useState<PointerDownState | null>(null);
  const rval = (val - min) / (max - min);
  const angle = (1-rval)*(5/4*pi) + (rval)*(-1/4*pi);

  return (
    <svg className="block w-16 h-20 stroke-[#def] stroke-2 [fill-opacity:0]" viewBox="-100 -150 200 250"
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        setPtr({ val0: rval, y0: e.clientY });
      }}

      onPointerUp={(e) => {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
        setPtr(null);
      }}

      onPointerMove={(e) => {
        if (!ptr || !onChange) {
          return;
        }
        const scale = e.altKey ? 0.001 : 0.01;
        let newRVal = ptr.val0 + (ptr.y0 - e.clientY) * scale;
        if (newRVal < 0) {
          newRVal = 0;
        }
        if (newRVal > 1) {
          newRVal = 1;
        }

        onChange(min + newRVal * (max - min));
      }}
    >
      <g transform="scale(1, -1)">
        <path
          d={`M ${ro*Math.cos(5/4*pi)}, ${ro*Math.sin(5/4*pi)}
              A ${ro} ${ro} ${0} 1 0 ${ro*Math.cos(-1/4*pi)}, ${ro*Math.sin(-1/4*pi)}
           `}
        />
        <path
          d={`M ${ro*Math.cos(5/4*pi)}, ${ro*Math.sin(5/4*pi)}
              L ${ri*Math.cos(5/4*pi)}, ${ri*Math.sin(5/4*pi)}
            `}
        />
        <path
          d={`M ${ro*Math.cos(-1/4*pi)}, ${ro*Math.sin(-1/4*pi)}
              L ${ri*Math.cos(-1/4*pi)}, ${ri*Math.sin(-1/4*pi)}
            `}
        />
        <path
          d={`M ${ro*0.9*Math.cos(angle)}, ${ro*0.9*Math.sin(angle)}
              L ${ri*Math.cos(angle)}, ${ri*Math.sin(angle)}
            `}
          strokeWidth={8}
        />
        <circle cx={0} cy={0} r={ri} strokeWidth={8}/>
      </g>
      <text
        className={cn(textStyle(), 'text-[36px]')}
        x="0" y="0"
      >
        {val.toPrecision(3)}
      </text>
      <text
        className={cn(textStyle(), 'text-[24px]')}
        x="0" y="-125"
      >
        {caption}
      </text>
    </svg>
  );
}

function textStyle() {
  return `
    font-sans
    [fill-opacity:1]
    stroke-none
    fill-[#def]
    select-none
    [text-anchor:middle]
    [dominant-baseline:central]
  `;
}
