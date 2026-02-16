import { useDie } from "@/hooks/useDie.tsx";
import { useDiceRegistry } from "@/providers/DiceRegistryContext.tsx";
import type { SelectedDie } from "@/types/game.ts";
import cn from "@/utilities/cn.ts";
import { useEffect } from "react";

type Props = {
  id: string;
  isSelected: boolean;
  onClick?: (dieValue: SelectedDie["value"]) => void;
};

const DieView = (props: Props) => {
  const { id, onClick, isSelected } = props;

  const die = useDie();
  const { isRolling } = die;

  const { register, unregister } = useDiceRegistry();

  const handleDieClick = () => {
    if (isRolling) return;
    if (!onClick) return;

    onClick(die.value);
  };

  useEffect(() => {
    register(id, die);

    return () => {
      unregister(id);
    };
  }, [id]);

  return (
    <div
      className={cn(
        "outline-amber-500",
        isSelected ? "outline-4" : "outline-0",
        isRolling ? "cursor-not-allowed" : "cursor-pointer",
      )}
      onClick={handleDieClick}
    >
      {die.DieCube}
    </div>
  );
};

export default DieView;
