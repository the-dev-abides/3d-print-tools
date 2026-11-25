import type { RootState } from "@/store/root-reducer";

// The number of steps in an empty history.
const noSteps = 0;

// Tells if the undo history has a change that an undo can reverse.
const selectCanUndo = (state: RootState): boolean =>
  state.projects.past.length > noSteps;

// Tells if the redo history has a change that a redo can apply again.
const selectCanRedo = (state: RootState): boolean =>
  state.projects.future.length > noSteps;

export { selectCanRedo, selectCanUndo };
