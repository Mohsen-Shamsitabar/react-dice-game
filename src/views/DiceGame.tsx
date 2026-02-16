import ActionHints from "@/components/ActionHints.tsx";
import ActivePlayerDisplay from "@/components/ActivePlayerDisplay.tsx";
import DiceContainer from "@/components/DiceContainer.tsx";
import ScoreSheet from "@/components/ScoreSheet.tsx";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog.tsx";
import { DiceRegistryProvider } from "@/providers/DiceRegistryContext.tsx";
import { useGameStateManager } from "@/providers/GameStateManager.tsx";
import { useInputManager } from "@/providers/InputManager.tsx";
import { useEffect, useRef, useState } from "react";

const DiceGame = () => {
  const [isEndgameDialogVisible, setIsEndgameDialogVisible] =
    useState<boolean>(false);

  const helpDialogTriggerRef = useRef<HTMLButtonElement | null>(null);

  const { getActivePlayer, victoriousPlayer } = useGameStateManager();
  const { changeHelpDialogOnChangeFnRef } = useInputManager();
  const { name } = getActivePlayer();

  const renderEndgameDialogContent = () => {
    if (!victoriousPlayer) return null;

    return (
      <DialogContent hideCloseButton>
        <DialogHeader>
          <DialogTitle>The game is over</DialogTitle>

          <DialogDescription>
            {`${victoriousPlayer.name} won!`}
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    );
  };

  useEffect(() => {
    if (!victoriousPlayer) return;

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsEndgameDialogVisible(true);
  }, [victoriousPlayer]);

  useEffect(() => {
    const { current: helpDialogTriggerEl } = helpDialogTriggerRef;

    if (!helpDialogTriggerEl) return;

    changeHelpDialogOnChangeFnRef(() => helpDialogTriggerEl.click());
  }, []);

  return (
    <>
      <Dialog open={isEndgameDialogVisible}>
        {renderEndgameDialogContent()}
      </Dialog>

      <Dialog defaultOpen={false}>
        <DialogTrigger ref={helpDialogTriggerRef} />

        <DialogContent>
          <DialogHeader>
            <DialogTitle>How to play</DialogTitle>

            <DialogDescription />

            <div className="no-scrollbar -mx-4 flex max-h-[50vh] flex-col gap-y-4 overflow-y-auto px-4">
              <section>
                <h6 className="font-black">- - - Actions:</h6>

                <ol className="ml-2">
                  <h6 className="font-bold">Q - Score & Continue</h6>
                  <p className="mb-4">
                    Score selected dice and continue playing with the remaining
                    dice.
                  </p>

                  <h6 className="font-bold">E - Score & Pass</h6>
                  <p className="mb-4">Score selected dice and end your turn.</p>

                  <h6 className="font-bold">G - Give up</h6>
                  <p className="mb-4">
                    When there is no way to score (BUST), end your turn and
                    remove all points earned this round.
                  </p>

                  <p>
                    Whenever you choose to score all 6 dice in a round and
                    continue, all dice will roll on the next round!
                  </p>
                </ol>
              </section>

              <section className="flex flex-col gap-y-4">
                <h6 className="font-black">- - - Scoring System:</h6>

                <ol className="ml-2">
                  <h6 className="font-bold">1) Straights:</h6>

                  <ol className="ml-6">
                    <p>1-2-3-4-5 → 500</p>
                    <p>2-3-4-5-6 → 750</p>
                    <p>1-2-3-4-5-6 → 1,500</p>
                  </ol>
                </ol>

                <ol className="ml-2">
                  <h6 className="font-bold">2) Multiples of a Kind:</h6>

                  <p className="ml-6">Let X be the face value.</p>

                  <ol className="ml-10">
                    <p>Three of a kind → X × 100</p>
                    <p className="ml-4">Exception: three 1s → 1,000</p>
                    <p>Four of a kind → double the triple</p>
                    <p>Five of a kind → double the again</p>
                    <p>Six of a kind → double the again</p>
                  </ol>

                  <p className="ml-6">Examples:</p>

                  <ol className="ml-10">
                    <p>3×4 → 400</p>
                    <p>4×4 → 800</p>
                    <p>5×4 → 1,600</p>
                    <p>6×4 → 3,200</p>
                    <p>3×1 → 1,000</p>
                    <p>4×1 → 2,000</p>
                    <p>6×1 → 8,000</p>
                  </ol>
                </ol>

                <ol className="ml-2">
                  <h6 className="font-bold">3) Pairs / Sets Combos:</h6>

                  <ol className="ml-6">
                    <p>Three pairs (e.g., 2-2, 4-4, 6-6) → 1,000</p>
                    <p>Two triples (e.g., 3-3-3 and 5-5-5) → 1,200</p>
                  </ol>
                </ol>

                <ol className="ml-2">
                  <h6 className="font-bold">4) Single-Die Scores:</h6>

                  <ol className="ml-6">
                    <p>Single 1 → 100 points</p>
                    <p>Single 5 → 50 points</p>
                  </ol>
                </ol>

                <ol className="ml-2">
                  <h6 className="mb-1 font-bold">
                    You may combine any multiples and any 1s and 5s not used in
                    another combo to score.
                  </h6>

                  <p className="ml-6">Example roll: 1, 1, 1, 5, 5, 3</p>

                  <ol className="ml-10">
                    <p>Three 1s = 1,000</p>
                    <p>Two 5s = 100</p>
                    <p>Total = 1,100</p>
                  </ol>
                </ol>
              </section>
            </div>
          </DialogHeader>
        </DialogContent>
      </Dialog>

      <main className="flex size-full flex-col items-center justify-between px-8 py-16">
        <header className="select-none">
          <ActivePlayerDisplay />
        </header>

        <DiceRegistryProvider key={name}>
          <section>
            <DiceContainer />
          </section>
        </DiceRegistryProvider>

        <footer className="flex w-full flex-row items-end justify-between">
          <section className="select-none">
            <ScoreSheet />
          </section>

          <section className="select-none">
            <ActionHints />
          </section>
        </footer>
      </main>
    </>
  );
};

export default DiceGame;
