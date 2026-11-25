import { combineReducers } from "@reduxjs/toolkit";

import { projectsSlice } from "@/store/projects-slice";

export const rootReducer = combineReducers({
  projects: projectsSlice.reducer,
});

/*
 * The shape of the state is not public.
 * Read the state only through the functions in `selectors`.
 */
export type RootState = ReturnType<typeof rootReducer>;
