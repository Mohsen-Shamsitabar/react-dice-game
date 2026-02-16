import DiceGrid from "@/components/DiceGrid.tsx";
import DieFace from "@/components/DieFace.tsx";
import { DIE_SIZE } from "@/constants/die-settings.ts";
import type { Die } from "@/types/die.ts";

type Props = {
  scoredValues: Die["value"][];
};

const ScoredDiceContainer = (props: Props) => {
  const { scoredValues } = props;

  const renderValues = () => {
    return scoredValues.map((value, idx) => (
      <DieFace
        key={idx}
        value={value}
        className="static!"
        style={{
          width: `${DIE_SIZE}px`,
          height: `${DIE_SIZE}px`,
        }}
      />
    ));
  };

  return <DiceGrid>{renderValues()}</DiceGrid>;
};

export default ScoredDiceContainer;
