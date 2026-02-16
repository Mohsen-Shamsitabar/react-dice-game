import PlayingDiceContainer from "@/components/PlayingDiceContainer.tsx";
import ScoredDiceContainer from "@/components/ScoredDiceContainer.tsx";
import { useDiceRegistry } from "@/providers/DiceRegistryContext.tsx";
import { useGameStateManager } from "@/providers/GameStateManager.tsx";
import type { Die } from "@/types/die.ts";
import type { Player, SelectedDie } from "@/types/game.ts";
import { useEffect, useRef, useState } from "react";

// store ids
const INITIAL_DICE = ["d1", "d2", "d3", "d4", "d5", "d6"];

const DiceContainer = () => {
  const [playingDice, setPlayingDice] = useState<string[]>(INITIAL_DICE);
  const [scoredValues, setScoredValues] = useState<Die["value"][]>([]);

  const prevPlayerNameRef = useRef<Player["name"] | null>(null);

  const { resetRegistery } = useDiceRegistry();

  const { getActivePlayer } = useGameStateManager();

  const { name } = getActivePlayer();

  const resetDice = () => {
    setPlayingDice(INITIAL_DICE);
    setScoredValues([]);
    resetRegistery();
  };

  const moveDice = (selectedDice: SelectedDie[]) => {
    const selectedDiceIds = selectedDice.map(selectedDie => selectedDie.id);
    const selectedDiceValues = selectedDice.map(
      selectedDie => selectedDie.value,
    );

    const newPlayingDice = playingDice.filter(
      playingDieId => !selectedDiceIds.includes(playingDieId),
    );

    const newScoredValues = [...scoredValues, ...selectedDiceValues];

    if (newPlayingDice.length === 0) {
      resetDice();
      return;
    }

    setPlayingDice(newPlayingDice);
    setScoredValues(newScoredValues);
  };

  useEffect(() => {
    const { current: prevPlayerName } = prevPlayerNameRef;

    if (prevPlayerName === name) return;

    if (prevPlayerName === null) {
      prevPlayerNameRef.current = name;
      return;
    }

    prevPlayerNameRef.current = name;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    resetDice();
  }, [name]);

  return (
    <div
      key={name}
      className="flex flex-row items-center justify-center gap-x-16"
    >
      <PlayingDiceContainer
        playingDice={playingDice}
        moveDice={moveDice}
      />

      <ScoredDiceContainer scoredValues={scoredValues} />
    </div>
  );
};

export default DiceContainer;
