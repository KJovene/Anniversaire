import { useState, type CSSProperties } from "react";
import type { Gift } from "../data/cards";
import FlowerIcon from "./FlowerIcon";

const RIBBON_COLORS: Record<string, string> = {
  Cuisine: "oklch(0.58 0.09 250)",
  Céramique: "#d8b98a",
  Massage: "oklch(0.70 0.08 250)",
};

interface GiftCardProps {
  gift: Gift;
}

export default function GiftCard({ gift }: GiftCardProps) {
  const [flipped, setFlipped] = useState(false);
  const ribbon = RIBBON_COLORS[gift.category] ?? "oklch(0.58 0.09 250)";

  return (
    <div
      className={`gift-scene h-[176px] w-[152px] ${flipped ? "is-flipped" : ""}`}
      style={{ "--ribbon": ribbon } as CSSProperties}
      onTouchStart={() => setFlipped(true)}
    >
      <div className="gift-card">
        <div className="gift-face gift-front">
          <span className="gift-ribbon-v" />
          <span className="gift-ribbon-h" />
          <FlowerIcon size={30} color="white" className="gift-flower" />
        </div>

        <a
          href={gift.href}
          target="_blank"
          rel="noreferrer"
          className="gift-face gift-back"
        >
          <span className="text-[10.5px] tracking-[.18em] text-blue-mid uppercase">
            {gift.category}
          </span>
          <span className="font-display text-[19px] leading-[1.15] font-normal text-ink-strong">
            {gift.label}
          </span>
          <span className="text-[11px] tracking-[.1em] text-[oklch(0.55_0.10_250)] uppercase">
            Ouvrir →
          </span>
        </a>
      </div>
    </div>
  );
}
