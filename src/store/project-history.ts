/*
 * The undo history of the projects.
 * One history applies to all projects. Each action of the projects slice
 * that changes the projects is one undo step. A new operation needs no code
 * here.
 * The history is not saved. It is empty when the store starts.
 */
// eslint-disable-next-line import-x/no-rename-default -- The redux-undo file is minified. The name of its default export there is `C`. The documented name is `undoable`.
import undoable, { ActionCreators, newHistory } from "redux-undo";

import type { StateWithHistory } from "redux-undo";
import { projectsSlice } from "@/store/projects-slice";

import type { Project } from "@/store/project";

type ProjectHistory = StateWithHistory<Project[]>;

const projectHistoryReducer = undoable(projectsSlice.reducer);

// Makes the history for the start of the store: the projects and no steps.
const startProjectHistory = (projects: Project[]): ProjectHistory =>
  newHistory([], projects, []);

/*
 * The actions that go back and forward in the history. They are not public.
 * The operations `undo` and `redo` are the public interface.
 */
const { redo: stepRedone, undo: stepUndone } = ActionCreators;

export type { ProjectHistory };

export { projectHistoryReducer, startProjectHistory, stepRedone, stepUndone };
