import DiceGrid from "@/components/DiceGrid.tsx";
import DieView from "@/components/DieView.tsx";
import { useDiceRegistry } from "@/providers/DiceRegistryContext.tsx";
import { useGameStateManager } from "@/providers/GameStateManager.tsx";
import { useInputManager } from "@/providers/InputManager.tsx";
import type { SelectedDie } from "@/types/game.ts";
import scoreDice from "@/utilities/score-dice.ts";
import { useEffect, useState } from "react";

type Props = {
  playingDice: string[];
  moveDice: (selectedDice: SelectedDie[]) => void;
};

const PlayingDiceContainer = (props: Props) => {
  const { playingDice, moveDice } = props;

  const containerKey = playingDice.join("-");

  const [selectedDice, setSelectedDice] = useState<SelectedDie[]>([]);
  const [canScore, setCanScore] = useState(false);
  const [canRoll, setCanRoll] = useState(false);

  const gameStateManager = useGameStateManager();
  const { rollDice } = useDiceRegistry();
  const { changeMoveDiceFn, canScoreRef } = useInputManager();

  const { updateActivePlayerData, getActivePlayer } = gameStateManager;

  useEffect(() => {
    const selectedDiceValues = selectedDice.map(die => die.value);

    const selectedScore = scoreDice(selectedDiceValues);

    updateActivePlayerData({ selectedScore });

    if (selectedScore <= 0) {
      canScoreRef.current = false;

      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCanScore(false);
      return;
    }

    canScoreRef.current = true;
    setCanScore(true);
  }, [selectedDice]);

  useEffect(() => {
    if (!canRoll) return;

    rollDice();
  }, [playingDice, canRoll]);

  useEffect(() => {
    if (canRoll) return;

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCanRoll(true);
  }, [canRoll]);

  const makeHandleDieClick =
    (dieId: SelectedDie["id"]) => (dieValue: SelectedDie["value"]) => {
      if (selectedDice.find(die => die.id === dieId)) {
        const newSelectedDice: SelectedDie[] = selectedDice.filter(
          die => die.id !== dieId,
        );

        setSelectedDice(newSelectedDice);
        return;
      }

      const newSelectedDice: SelectedDie[] = [
        ...selectedDice,
        { id: dieId, value: dieValue },
      ];

      setSelectedDice(newSelectedDice);
    };

  const handleMoveDice = () => {
    if (!canScore) return;

    const activePlayer = getActivePlayer();
    const { selectedScore, roundScore } = activePlayer;
    const newRoundScore = roundScore + selectedScore;

    updateActivePlayerData({
      roundScore: newRoundScore,
      selectedScore: 0,
    });

    moveDice(selectedDice);
    setSelectedDice([]);
    setCanScore(false);
  };

  const renderDice = () => {
    return playingDice.map(id => (
      <DieView
        onClick={makeHandleDieClick(id)}
        isSelected={selectedDice.map(die => die.id).includes(id)}
        key={id}
        id={id}
      />
    ));
  };

  // register handleMoveDice on keyboard manager
  useEffect(() => {
    changeMoveDiceFn(handleMoveDice);
  }, [handleMoveDice]);

  return <DiceGrid key={containerKey}>{renderDice()}</DiceGrid>;
};

export default PlayingDiceContainer;
