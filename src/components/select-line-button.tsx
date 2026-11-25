import { useCallback } from "react";

import type { JSX } from "react";

interface SelectLineButtonProps {
  readonly isSelected: boolean;
  readonly label: string;
  readonly lineId: string;
  readonly onToggle: (lineId: string) => void;
}

/*
 * The `after` element of the button covers the full line. Thus a click at
 * each position on the line operates the button. The line must have
 * `position: relative`. The other controls of the line must be above the
 * `after` element.
 */
const buttonStyle =
  "cursor-pointer text-left outline-none after:absolute after:inset-0 focus-visible:after:ring-2 focus-visible:after:ring-ring focus-visible:after:ring-inset";

/*
 * The button that selects one line of the constraints table. It shows the
 * label of the constraint. A click on the selected line removes the
 * selection.
 */
export const SelectLineButton = ({
  isSelected,
  label,
  lineId,
  onToggle,
}: SelectLineButtonProps): JSX.Element => {
  const handleClick = useCallback(() => {
    onToggle(lineId);
  }, [lineId, onToggle]);

  return (
    <button
      aria-label={`Select the line ${label}`}
      aria-pressed={isSelected}
      className={buttonStyle}
      data-select-line=""
      onClick={handleClick}
      type="button"
    >
      {label}
    </button>
  );
};
