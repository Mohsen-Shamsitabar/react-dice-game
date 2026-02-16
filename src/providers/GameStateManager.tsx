import { TOTAL_SCORE_GOAL } from "@/constants/game-settings.ts";
import type { GameState, Player } from "@/types/game.ts";
import { createContext, useContext, useState } from "react";

type ContextValue = GameState;

const GameStateManagerContext = createContext<ContextValue | null>(null);

export const GameStateManagerProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const [victoriousPlayer, setVictoriousPlayer] =
    useState<GameState["victoriousPlayer"]>(null);

  const [activePlayerIdx, setActivePlayerIdx] = useState<0 | 1>(0);

  const [players, setPlayers] = useState<GameState["players"]>([
    {
      name: "Player1",
      totalScore: 0,
      roundScore: 0,
      selectedScore: 0,
      color: "#0000ff",
    },
    {
      name: "Player2",
      totalScore: 0,
      roundScore: 0,
      selectedScore: 0,
      color: "#ff0000",
    },
  ]);

  const updateActivePlayerData = (
    newPlayerData: Partial<Omit<Player, "color">>,
  ): void => {
    const {
      name: newName,
      totalScore: newTotalScore,
      roundScore: newRoundScore,
      selectedScore: newSelectedScore,
    } = newPlayerData;

    const newPlayers: GameState["players"] = [...players];

    if (typeof newName !== "undefined") {
      newPlayers[activePlayerIdx].name = newName;
    }

    if (typeof newTotalScore !== "undefined") {
      newPlayers[activePlayerIdx].totalScore = newTotalScore;
    }

    if (typeof newRoundScore !== "undefined") {
      newPlayers[activePlayerIdx].roundScore = newRoundScore;
    }

    if (typeof newSelectedScore !== "undefined") {
      newPlayers[activePlayerIdx].selectedScore = newSelectedScore;
    }

    setPlayers(newPlayers);
  };

  const resetRound = () => {
    const newPlayers: GameState["players"] = [...players];

    newPlayers.forEach(player => {
      player.roundScore = 0;
      player.selectedScore = 0;
    });

    setPlayers(newPlayers);
  };

  const changePlayer = (options: { shouldScore: boolean }): void => {
    const { shouldScore } = options;

    if (shouldScore) {
      const activePlayer = getActivePlayer();

      const playerTotalScore =
        activePlayer.totalScore + activePlayer.roundScore;

      updateActivePlayerData({ totalScore: playerTotalScore });

      if (playerTotalScore >= TOTAL_SCORE_GOAL) {
        setVictoriousPlayer(activePlayer);
      }
    }

    resetRound();

    if (activePlayerIdx === 0) {
      setActivePlayerIdx(1);
      return;
    }

    setActivePlayerIdx(0);
  };

  const getActivePlayer = (): Player => {
    return players[activePlayerIdx];
  };

  return (
    <GameStateManagerContext.Provider
      value={{
        players,
        victoriousPlayer,
        updateActivePlayerData,
        changePlayer,
        getActivePlayer,
      }}
    >
      {children}
    </GameStateManagerContext.Provider>
  );
};

export const useGameStateManager = () => {
  const ctx = useContext(GameStateManagerContext);

  if (!ctx)
    throw new Error(
      "useGameStateManager must be used inside GameStateManagerContextProvider",
    );
  return ctx;
};
