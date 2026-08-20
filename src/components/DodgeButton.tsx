import { useRef, useState, type CSSProperties } from "react";
import { DODGE_LABELS } from "../data/cards";

const BUTTON_WIDTH = 240;
const BUTTON_HEIGHT = 60;
const MARGIN = 24;

interface Position {
  x: number;
  y: number;
}

export default function DodgeButton() {
  const [pos, setPos] = useState<Position | null>(null);
  const [dodges, setDodges] = useState(0);
  const posRef = useRef<Position | null>(null);
  // React's touchstart listener is passive, so preventDefault() can't stop the
  // synthetic click that follows a tap — guard against the double dodge instead.
  const justTouchedRef = useRef(false);

  const dodge = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    let x = 0;
    let y = 0;

    for (let i = 0; i < 12; i++) {
      x = MARGIN + Math.random() * Math.max(1, w - BUTTON_WIDTH - MARGIN * 2);
      y = MARGIN + Math.random() * Math.max(1, h - BUTTON_HEIGHT - MARGIN * 2);
      const prev = posRef.current;
      if (!prev || Math.hypot(x - prev.x, y - prev.y) > Math.min(w, h) * 0.35) {
        break;
      }
    }

    const next = { x, y };
    posRef.current = next;
    setPos(next);
    setDodges((d) => d + 1);
  };

  const handleTouchStart = () => {
    justTouchedRef.current = true;
    dodge();
  };

  const handleClick = () => {
    if (justTouchedRef.current) {
      justTouchedRef.current = false;
      return;
    }
    dodge();
  };

  const label = DODGE_LABELS[Math.min(dodges, DODGE_LABELS.length - 1)];

  const style: CSSProperties = pos
    ? { left: `${Math.round(pos.x)}px`, top: `${Math.round(pos.y)}px`, transform: "none" }
    : { left: "50%", top: "calc(100% - 74px)", transform: "translateX(-50%)" };

  return (
    <div className="dodge-wrap fixed z-20" style={style}>
      <button
        type="button"
        onMouseEnter={dodge}
        onClick={handleClick}
        onFocus={dodge}
        onTouchStart={handleTouchStart}
        className="dodge-btn font-sans appearance-none rounded-full border border-[oklch(0.84_0.045_250)] px-[30px] py-[15px] text-[14px] tracking-[.06em] whitespace-nowrap text-[oklch(0.44_0.06_250)] cursor-pointer touch-manipulation select-none"
      >
        {label}
      </button>
    </div>
  );
}
