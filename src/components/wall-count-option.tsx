import { useCallback } from "react";

import type { JSX } from "react";
import type { WallCount } from "@/store/constraint";

interface WallCountOptionProps {
  readonly groupName: string;
  readonly isSelected: boolean;
  readonly onSelect: (wallCount: WallCount) => void;
  readonly text: string;
  readonly wallCount: WallCount;
}

// One position of the wall count switch.
export const WallCountOption = ({
  groupName,
  isSelected,
  onSelect,
  text,
  wallCount,
}: WallCountOptionProps): JSX.Element => {
  const handleChange = useCallback(() => {
    onSelect(wallCount);
  }, [onSelect, wallCount]);

  return (
    <label className="cursor-pointer rounded-md px-3 py-1 text-sm font-medium select-none has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:ring-3 has-focus-visible:ring-ring/50">
      <input
        aria-label={text}
        checked={isSelected}
        className="sr-only"
        name={groupName}
        onChange={handleChange}
        type="radio"
        value={wallCount}
      />
      {text}
    </label>
  );
};
