import { toast } from "sonner";

// A button in a message, for example an Undo button.
interface MessageAction {
  readonly label: string;
  readonly onAction: () => void;
}

/*
 * Shows a short message for a few seconds, for example after a copy.
 * The message area shows the message. A message can have one button.
 */
const showMessage = (text: string, action?: MessageAction): void => {
  if (!action) {
    toast(text);

    return;
  }

  toast(text, { action: { label: action.label, onClick: action.onAction } });
};

export type { MessageAction };

export { showMessage };
