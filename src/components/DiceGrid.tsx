import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

const DiceGrid = (props: Props) => {
  const { children } = props;

  return <div className="grid grid-cols-3 grid-rows-2 gap-4">{children}</div>;
};

export default DiceGrid;
