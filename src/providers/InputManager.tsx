import {
  GIVE_UP_KEY,
  HELP_KEY,
  SCORE_CONTINUE_KEY,
  SCORE_PASS_KEY,
} from "@/constants/input-settings.ts";
import { useGameStateManager } from "@/providers/GameStateManager.tsx";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type RefObject,
} from "react";

type ContextValue = {
  changeMoveDiceFn: (newMoveDiceFn: () => void) => void;
  changeHelpDialogOnChangeFnRef: (
    newHelpDialogOnChangeFnRef: () => void,
  ) => void;
  canScoreRef: RefObject<boolean>;
};

const InputManagerContext = createContext<ContextValue | null>(null);

export const InputManagerProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const moveDiceFnRef = useRef<() => void>(() => void 0);
  const helpDialogOnChangeFnRef = useRef<() => void>(() => void 0);
  const canScoreRef = useRef<boolean>(false);

  const changeMoveDiceFn = useCallback((newMoveDiceFn: () => void) => {
    moveDiceFnRef.current = newMoveDiceFn;
  }, []);

  const changeHelpDialogOnChangeFnRef = useCallback(
    (newHelpDialogOnChangeFnRef: () => void) => {
      helpDialogOnChangeFnRef.current = newHelpDialogOnChangeFnRef;
    },
    [],
  );

  const { changePlayer } = useGameStateManager();

  const handleKeyboardInput = (event: KeyboardEvent) => {
    const key = event.key;

    switch (key) {
      case HELP_KEY: {
        console.log("help");

        helpDialogOnChangeFnRef.current();

        return;
      }

      case SCORE_CONTINUE_KEY: {
        console.log("score continue");

        if (!canScoreRef.current) return;

        moveDiceFnRef.current();

        return;
      }

      case SCORE_PASS_KEY: {
        console.log("score pass");

        if (!canScoreRef.current) return;

        moveDiceFnRef.current();
        changePlayer({ shouldScore: true });

        return;
      }

      case GIVE_UP_KEY: {
        console.log("give up");

        changePlayer({ shouldScore: false });

        return;
      }

      default: {
        return;
      }
    }
  };

  useEffect(() => {
    window.addEventListener("keypress", handleKeyboardInput);

    return () => {
      window.removeEventListener("keypress", handleKeyboardInput);
    };
  }, [handleKeyboardInput]);

  return (
    <InputManagerContext.Provider
      value={{
        canScoreRef,
        changeHelpDialogOnChangeFnRef,
        changeMoveDiceFn,
      }}
    >
      {children}
    </InputManagerContext.Provider>
  );
};

export const useInputManager = () => {
  const ctx = useContext(InputManagerContext);

  if (!ctx)
    throw new Error(
      "useInputManager must be used inside InputManagerContextProvider",
    );
  return ctx;
};
