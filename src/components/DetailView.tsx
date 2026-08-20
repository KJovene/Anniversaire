import type { Activity } from "../data/cards";

interface DetailViewProps {
  activity: Activity;
  onBack: () => void;
}

export default function DetailView({ activity, onBack }: DetailViewProps) {
  return (
    <div className="animate-fade-up-detail flex w-[min(560px,100%)] flex-col gap-[22px]">
      <div className="flex flex-col items-center gap-[8px] text-center">
        <h2 className="font-display m-0 text-[clamp(34px,4.4vw,52px)] leading-[1.05] font-normal text-ink-strong">
          {activity.title}
        </h2>
        <p className="m-0 text-[15px] font-light text-ink-soft">{activity.desc}</p>
      </div>

      <div className="links-panel flex flex-col gap-[12px] rounded-[20px] border border-[oklch(0.87_0.04_250)] p-[24px]">
        {activity.links.map((link, i) => (
          <a
            key={i}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="link-row flex items-center justify-between gap-[16px] rounded-[13px] border border-border-soft px-[18px] py-[15px] text-[15px] text-[oklch(0.34_0.05_250)] no-underline"
          >
            <span>{link.label}</span>
            <span className="text-[12px] tracking-[.14em] text-blue-mid uppercase">
              Ouvrir
            </span>
          </a>
        ))}
      </div>

      <button
        type="button"
        onClick={onBack}
        className="back-btn font-sans mt-[4px] self-center appearance-none cursor-pointer rounded-full border border-border px-[24px] py-[12px] text-[14px] tracking-[.08em] text-blue"
      >
        ← Revenir aux cartes
      </button>
    </div>
  );
}
