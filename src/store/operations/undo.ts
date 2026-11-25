import { stepUndone } from "@/store/project-history";

import type { AppThunk } from "@/store/store";

/*
 * Reverses the last change to the projects.
 * If the undo history is empty, the store does not change.
 */
export const undo = (): AppThunk => (dispatch) => {
  dispatch(stepUndone());
};
