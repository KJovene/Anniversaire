import { useState } from "react";
import Background from "./components/Background";
import IntroView from "./components/IntroView";
import GiftsView from "./components/GiftsView";
import DodgeButton from "./components/DodgeButton";
import FlowerBurst from "./components/FlowerBurst";

const VIEW_SWITCH_DELAY = 480;
const BURST_CLEANUP_DELAY = 1050;

type View = "intro" | "gifts";

function App() {
  const [view, setView] = useState<View>("intro");
  const [burstOrigin, setBurstOrigin] = useState<{ x: number; y: number } | null>(null);

  const handleReveal = (button: HTMLButtonElement) => {
    const rect = button.getBoundingClientRect();
    setBurstOrigin({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
    window.setTimeout(() => setView("gifts"), VIEW_SWITCH_DELAY);
    window.setTimeout(() => setBurstOrigin(null), BURST_CLEANUP_DELAY);
  };

  return (
    <>
      <Background />
      <main className="relative flex min-h-dvh flex-col items-center justify-center gap-[24px] px-[20px] pt-[32px] pb-[110px] sm:gap-[34px] sm:px-[40px] sm:pt-[48px] sm:pb-[96px]">
        {view === "intro" ? (
          <IntroView onReveal={handleReveal} />
        ) : (
          <GiftsView onBack={() => setView("intro")} />
        )}
      </main>
      {burstOrigin && <FlowerBurst origin={burstOrigin} />}
      {view === "gifts" && <DodgeButton />}
    </>
  );
}

export default App;
