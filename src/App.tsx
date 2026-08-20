import { useState } from "react";
import Background from "./components/Background";
import ChoiceView from "./components/ChoiceView";
import DetailView from "./components/DetailView";
import DodgeButton from "./components/DodgeButton";
import type { Activity } from "./data/cards";

function App() {
  const [selected, setSelected] = useState<Activity | null>(null);

  return (
    <>
      <Background />
      <main className="relative flex min-h-dvh flex-col items-center justify-center gap-[24px] px-[20px] pt-[32px] pb-[110px] sm:gap-[34px] sm:px-[40px] sm:pt-[48px] sm:pb-[96px]">
        {selected ? (
          <DetailView activity={selected} onBack={() => setSelected(null)} />
        ) : (
          <ChoiceView onSelect={setSelected} />
        )}
      </main>
      <DodgeButton />
    </>
  );
}

export default App;
