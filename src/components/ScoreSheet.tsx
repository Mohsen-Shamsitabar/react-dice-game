import { Separator } from "@/components/ui/separator.tsx";
import { TOTAL_SCORE_GOAL } from "@/constants/game-settings.ts";
import { useGameStateManager } from "@/providers/GameStateManager.tsx";
import cn from "@/utilities/cn.ts";

const Divider = () => {
  return (
    <Separator
      className="h-24 rounded-2xl bg-black"
      orientation="vertical"
    />
  );
};

type InfoDisplayerProps = {
  contents: [string, string, string, string];
  className?: string;
  scoreColor?: string;
};

const InfoDisplayer = (props: InfoDisplayerProps) => {
  const { contents, className, scoreColor } = props;
  const [title, total, round, selected] = contents;

  return (
    <ol className={cn("flex flex-col items-center", className)}>
      <li className="font-medium">{title}</li>
      <li
        className={"text-lg font-bold"}
        style={{
          color: scoreColor,
        }}
      >
        {total}
      </li>
      <li className="text-slate-500">{round}</li>
      <li className="text-slate-500">{selected}</li>
    </ol>
  );
};

const ScoreSheet = () => {
  const { players } = useGameStateManager();
  const [player1, player2] = players;

  return (
    <div className="flex flex-row items-center gap-x-2">
      <InfoDisplayer
        className={`items-end!`}
        contents={[
          player1.name,
          `${player1.totalScore}`,
          `${player1.roundScore}`,
          `${player1.selectedScore}`,
        ]}
        scoreColor={player1.color}
      />

      <Divider />

      <InfoDisplayer
        contents={["Goal", `${TOTAL_SCORE_GOAL}`, "Round", "Selected"]}
      />

      <Divider />

      <InfoDisplayer
        className={`items-start! [&>:nth-child(2)]:text-[${player2.color}]`}
        contents={[
          `${player2.name}`,
          `${player2.totalScore}`,
          `${player2.roundScore}`,
          `${player2.selectedScore}`,
        ]}
        scoreColor={player2.color}
      />
    </div>
  );
};

export default ScoreSheet;
