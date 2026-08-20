import { NAME } from "../data/cards";

interface IntroViewProps {
  onReveal: (button: HTMLButtonElement) => void;
}

export default function IntroView({ onReveal }: IntroViewProps) {
  return (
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
      <button
        type="button"
        onClick={(e) => onReveal(e.currentTarget)}
        className="pill-btn mt-[20px] appearance-none cursor-pointer rounded-full border border-border px-[32px] py-[15px] font-sans text-[14px] tracking-[.1em] text-blue"
      >
        Voir le cadeau
      </button>
    </div>
  );
}
