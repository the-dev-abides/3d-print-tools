import { stepRedone } from "@/store/project-history";

import type { AppThunk } from "@/store/store";

/*
 * Applies again the last change that an undo reversed.
 * If the redo history is empty, the store does not change.
 */
export const redo = (): AppThunk => (dispatch) => {
  dispatch(stepRedone());
};
