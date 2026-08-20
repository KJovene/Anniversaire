import { NAME, CARDS, type Activity } from "../data/cards";

interface ChoiceViewProps {
  onSelect: (activity: Activity) => void;
}

export default function ChoiceView({ onSelect }: ChoiceViewProps) {
  return (
    <>
      <div className="animate-fade-up flex flex-col items-center gap-[10px] text-center">
        <div className="text-[22px] tracking-[.32em] text-blue-mid uppercase">
          Joyeux anniversaire
        </div>
        <h1 className="font-display m-0 text-[clamp(44px,6vw,78px)] leading-[1.02] font-normal text-ink-strong">
          {NAME}
        </h1>
        <p className="mt-[6px] max-w-[520px] text-pretty text-[16px] leading-[1.6] font-light text-ink-soft">
          Cette année, c'est toi qui choisis.
        </p>
        <p className="mt-[6px] max-w-[520px] text-pretty text-[16px] leading-[1.6] font-light text-ink-soft">
          (Pense à notre portefeuille quand même...)
        </p>
      </div>

      <div className="animate-fade-up-cards flex flex-wrap justify-center gap-[22px]">
        {CARDS.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => onSelect(c)}
            className="card flex w-[262px] max-w-full appearance-none flex-col gap-[12px] cursor-pointer rounded-[20px] border border-border pt-[26px] px-[24px] pb-[24px] text-left"
          >
            <h2 className="font-display m-0 text-[44px] leading-[1.05] font-normal text-blue">
              {c.title}
            </h2>
            <p className="m-0 text-pretty text-[14px] leading-[1.55] font-light text-ink-soft">
              {c.desc}
            </p>
            <div className="mt-auto pt-[4px] text-[12.5px] tracking-[.06em] text-[oklch(0.55_0.10_250)]">
              Découvrir les options →
            </div>
          </button>
        ))}
      </div>
    </>
  );
}
