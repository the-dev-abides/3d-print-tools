import { useEffect } from "react";

type Step = () => void;

/*
 * Tells if the event comes from a field in which the user types or selects.
 * There, the browser does its usual undo of the typed text.
 */
const isFromField = (event: KeyboardEvent): boolean =>
  event.target instanceof HTMLElement &&
  (event.target.isContentEditable ||
    event.target.matches("input, textarea, select"));

// Tells if the keys are Ctrl+Z, with or without Shift. On macOS, Cmd+Z.
const isHistoryShortcut = (event: KeyboardEvent): boolean =>
  (event.ctrlKey || event.metaKey) &&
  !event.altKey &&
  event.key.toLowerCase() === "z";

/*
 * Connects the keys to the undo history while the component is on the page.
 * Ctrl+Z does an undo. Ctrl+Shift+Z does a redo.
 * While the cursor is in a field, the shortcut belongs to the browser.
 */
export const useHistoryShortcuts = (onUndo: Step, onRedo: Step): void => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (!isHistoryShortcut(event) || isFromField(event)) {
        return;
      }

      event.preventDefault();

      if (event.shiftKey) {
        onRedo();
      } else {
        onUndo();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return (): void => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onRedo, onUndo]);
};
