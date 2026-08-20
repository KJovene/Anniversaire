import { GIFTS } from "../data/cards";
import GiftCard from "./GiftCard";

interface GiftsViewProps {
  onBack: () => void;
}

export default function GiftsView({ onBack }: GiftsViewProps) {
  return (
    <div className="animate-fade-up-detail flex w-full max-w-[720px] flex-col items-center gap-[26px]">
      <div className="flex flex-col items-center gap-[6px] text-center">
        <div className="text-[13px] tracking-[.28em] text-blue-mid uppercase">
          Choisis ton cadeau
        </div>
        <p className="m-0 max-w-[480px] text-pretty text-[14.5px] font-light text-ink-soft">
          Survole une carte pour la retourner, puis clique pour réserver.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-[16px]">
        {GIFTS.map((gift) => (
          <GiftCard key={gift.id} gift={gift} />
        ))}
      </div>

      <button
        type="button"
        onClick={onBack}
        className="pill-btn mt-[4px] appearance-none cursor-pointer rounded-full border border-border px-[24px] py-[12px] font-sans text-[14px] tracking-[.08em] text-blue"
      >
        ← Revenir
      </button>
    </div>
  );
}
