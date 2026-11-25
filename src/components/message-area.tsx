import { Toaster } from "sonner";

import type { JSX } from "react";

/*
 * The colours of a message come from the theme colours of this app.
 * The theme colours follow the light or dark setting of the operating
 * system. Each class is important, so that it replaces the colour of sonner.
 */
const messageColours =
  "[--normal-bg:var(--popover)]! [--normal-border:var(--border)]! [--normal-text:var(--popover-foreground)]!";

/*
 * The area that shows each short message, for example the confirmation
 * after a copy. `showMessage` in `src/lib/show-message.ts` adds a message.
 */
export const MessageArea = (): JSX.Element => (
  <Toaster className={messageColours} position="bottom-center" />
);
