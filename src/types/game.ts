import type { Die } from "@/types/die.ts";

export type Player = {
  name: string;
  totalScore: number;
  roundScore: number;
  selectedScore: number;
  color: string;
};

export type GameState = {
  players: [Player, Player];
  victoriousPlayer: Player | null;
  updateActivePlayerData: (newPlayerData: Partial<Player>) => void;
  changePlayer: (options: { shouldScore: boolean }) => void;
  getActivePlayer: () => Player;
};

export type SelectedDie = {
  id: string;
  value: Die["value"];
};
