import { Redo2, Undo2 } from "lucide-react";

import type { JSX } from "react";
import { Button } from "@/components/ui/button";
import { useHistoryControls } from "@/components/use-history-controls";
import { useHistoryShortcuts } from "@/components/use-history-shortcuts";

/*
 * The Undo button and the Redo button of the header.
 * Each button is disabled when its history is empty.
 */
export const HistoryButtons = (): JSX.Element => {
  const { canRedo, canUndo, handleRedo, handleUndo } = useHistoryControls();

  useHistoryShortcuts(handleUndo, handleRedo);

  return (
    <div className="flex items-center gap-2">
      <Button disabled={!canUndo} onClick={handleUndo} variant="outline">
        <Undo2 aria-hidden />
        Undo
      </Button>
      <Button disabled={!canRedo} onClick={handleRedo} variant="outline">
        <Redo2 aria-hidden />
        Redo
      </Button>
    </div>
  );
};
