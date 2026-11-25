import { combineReducers } from "@reduxjs/toolkit";

import { projectHistoryReducer } from "@/store/project-history";

export const rootReducer = combineReducers({
  projects: projectHistoryReducer,
});

/*
 * The shape of the state is not public.
 * Read the state only through the functions in `selectors`.
 */
export type RootState = ReturnType<typeof rootReducer>;
