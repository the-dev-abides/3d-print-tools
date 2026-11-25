import { useCallback } from "react";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { redo } from "@/store/operations/redo";
import { undo } from "@/store/operations/undo";
import { selectCanRedo, selectCanUndo } from "@/store/selectors/history";

interface HistoryControls {
  readonly canRedo: boolean;
  readonly canUndo: boolean;
  readonly handleRedo: () => void;
  readonly handleUndo: () => void;
}

// Gives the state and the handlers of the Undo button and the Redo button.
export const useHistoryControls = (): HistoryControls => {
  const dispatch = useAppDispatch();

  const handleUndo = useCallback(() => {
    dispatch(undo());
  }, [dispatch]);

  const handleRedo = useCallback(() => {
    dispatch(redo());
  }, [dispatch]);

  return {
    canRedo: useAppSelector(selectCanRedo),
    canUndo: useAppSelector(selectCanUndo),
    handleRedo,
    handleUndo,
  };
};
