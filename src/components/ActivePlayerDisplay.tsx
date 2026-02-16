import { useGameStateManager } from "@/providers/GameStateManager.tsx";

const ActivePlayerDisplay = () => {
  const { getActivePlayer } = useGameStateManager();

  const { name, color } = getActivePlayer();

  return (
    <section
      className="flex items-center justify-center border border-black px-4 py-2"
      style={{ backgroundColor: color }}
    >
      <span className="font-medium text-white">{`${name}'s turn`}</span>
    </section>
  );
};

export default ActivePlayerDisplay;
