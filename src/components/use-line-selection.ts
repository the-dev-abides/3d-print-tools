import { useCallback, useState } from "react";

interface LineSelection {
  // The identifier of the selected line. It is empty when no line is selected.
  readonly selectedLineId: string;
  // Selects the line. If the line is already selected, removes the selection.
  readonly toggleLine: (lineId: string) => void;
}

const noLine = "";

/*
 * The line selection of the constraints table. One line at most is selected.
 * The selection is view state. It is not in the store and it is not saved.
 */
export const useLineSelection = (): LineSelection => {
  const [selectedLineId, setSelectedLineId] = useState(noLine);

  const toggleLine = useCallback((lineId: string) => {
    setSelectedLineId((current) => {
      if (current === lineId) {
        return noLine;
      }

      return lineId;
    });
  }, []);

  return { selectedLineId, toggleLine };
};
