import { GameStateManagerProvider } from "@/providers/GameStateManager.tsx";
import { InputManagerProvider } from "@/providers/InputManager.tsx";
import DiceGame from "@/views/DiceGame.tsx";

const App = () => {
  return (
    <GameStateManagerProvider>
      <InputManagerProvider>
        <DiceGame />
      </InputManagerProvider>
    </GameStateManagerProvider>
  );
};

export default App;
