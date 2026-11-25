import { showMessage } from "@/lib/show-message";

// An async function changes each clipboard error into a refused promise.
const writeToClipboard = async (text: string): Promise<void> => {
  await navigator.clipboard.writeText(text);
};

/*
 * Copies the text to the clipboard. Then it shows a confirmation.
 * If the browser refuses the copy, it shows an error message.
 */
export const copyText = (text: string): void => {
  writeToClipboard(text).then(
    () => {
      showMessage(`Copied ${text}`);
    },
    () => {
      showMessage("The browser refused the copy.");
    },
  );
};
