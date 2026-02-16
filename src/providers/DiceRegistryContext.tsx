import type { Die } from "@/types/die.ts";
import { createContext, useCallback, useContext, useRef } from "react";

type DiceRegistry = {
  register: (id: string, api: Die) => void;
  unregister: (id: string) => void;
  rollDice: () => void;
  resetRegistery: () => void;
};

const DiceRegistryContext = createContext<DiceRegistry | null>(null);

export const DiceRegistryProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const isReadyRef = useRef<boolean>(false);
  const diceMap = useRef(new Map<string, Die>());

  const unregister = useCallback((id: string) => {
    diceMap.current.delete(id);
  }, []);

  const register = useCallback((id: string, die: Die) => {
    diceMap.current.set(id, die);

    if (diceMap.current.size === 6 && !isReadyRef.current) {
      isReadyRef.current = true;
    }
  }, []);

  const rollDice = useCallback(() => {
    if (!isReadyRef.current) {
      return;
    }

    diceMap.current.forEach(die => {
      die.roll();
    });
  }, []);

  const resetRegistery = useCallback(() => {
    diceMap.current.clear();
    isReadyRef.current = false;
  }, []);

  return (
    <DiceRegistryContext.Provider
      value={{
        register,
        unregister,
        rollDice,
        resetRegistery,
      }}
    >
      {children}
    </DiceRegistryContext.Provider>
  );
};

export const useDiceRegistry = () => {
  const ctx = useContext(DiceRegistryContext);

  if (!ctx)
    throw new Error("useDiceRegistry must be used inside DiceRegistryProvider");
  return ctx;
};
