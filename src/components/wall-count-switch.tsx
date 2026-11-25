import { useId } from "react";

import type { JSX } from "react";
import { WallCountOption } from "@/components/wall-count-option";

import type { WallCount } from "@/store/constraint";

interface WallCountSwitchProps {
  readonly onWallCountChange: (wallCount: WallCount) => void;
  // The wall count of the constraint draft.
  readonly wallCount: WallCount;
}

const oneWall = 1;
const twoWalls = 2;

/*
 * The two-position switch for the wall count of a constraint.
 * The wall count can be 1 or 2 only.
 */
export const WallCountSwitch = ({
  onWallCountChange,
  wallCount,
}: WallCountSwitchProps): JSX.Element => {
  const groupName = useId();

  return (
    <fieldset className="grid gap-2">
      <legend className="mb-2 text-sm leading-none font-medium">
        Wall count
      </legend>
      <div className="inline-flex w-fit gap-0.5 rounded-lg border p-0.5">
        <WallCountOption
          groupName={groupName}
          isSelected={wallCount === oneWall}
          onSelect={onWallCountChange}
          text="1 wall"
          wallCount={oneWall}
        />
        <WallCountOption
          groupName={groupName}
          isSelected={wallCount === twoWalls}
          onSelect={onWallCountChange}
          text="2 walls"
          wallCount={twoWalls}
        />
      </div>
    </fieldset>
  );
};
