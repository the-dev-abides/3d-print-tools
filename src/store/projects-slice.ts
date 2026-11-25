import { createSlice } from "@reduxjs/toolkit";

import { constraintAdded } from "@/store/reducers/constraint-added";
import { constraintDeleted } from "@/store/reducers/constraint-deleted";
import { constraintEdited } from "@/store/reducers/constraint-edited";
import { projectCreated } from "@/store/reducers/project-created";
import { projectSettingChanged } from "@/store/reducers/project-setting-changed";

import type { Project } from "@/store/project";

const noProjects: Project[] = [];

/*
 * The part of the store that holds all projects.
 * Each reducer is in its own file in `reducers`.
 * The operations in `operations` are the public interface. The actions of
 * this slice are not public.
 */
export const projectsSlice = createSlice({
  initialState: noProjects,
  name: "projects",
  reducers: {
    constraintAdded,
    constraintDeleted,
    constraintEdited,
    projectCreated,
    projectSettingChanged,
  },
});
