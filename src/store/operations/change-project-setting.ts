import { z } from "zod";

import { projectSchema } from "@/store/project";
import { projectsSlice } from "@/store/projects-slice";
import { selectProject } from "@/store/selectors/projects";

import type { ProjectSettingName } from "@/store/reducers/project-setting-changed";
import type { AppThunk } from "@/store/store";

// The result of the change operation.
interface ChangeProjectSettingResult {
  readonly permitted: boolean;
}

const minTextLength = 1;

/*
 * Changes typed text into a number.
 * Empty text is refused. Text that is not a number becomes "not a number".
 * The schema of the setting refuses "not a number".
 */
const typedSettingSchema = z
  .string()
  .trim()
  .min(minTextLength)
  .transform(Number);

// The permitted values of each project setting.
const settingSchemas = {
  decimalPlaces: typedSettingSchema.pipe(projectSchema.shape.decimalPlaces),
  defaultClearance: typedSettingSchema.pipe(
    projectSchema.shape.defaultClearance,
  ),
  defaultWallThickness: typedSettingSchema.pipe(
    projectSchema.shape.defaultWallThickness,
  ),
} as const;

/*
 * Changes one setting of a project to the value that the user typed.
 * The operation refuses a value that is not permitted. It also refuses a
 * project that does not exist. Then the store does not change.
 * The store also does not change if the setting already has the value.
 */
const changeProjectSetting =
  (
    projectId: string,
    setting: ProjectSettingName,
    typedValue: string,
  ): AppThunk<ChangeProjectSettingResult> =>
  (dispatch, getState) => {
    const project = selectProject(getState(), projectId);
    const check = settingSchemas[setting].safeParse(typedValue);

    if (!check.success || !project) {
      return { permitted: false };
    }

    if (project[setting] !== check.data) {
      dispatch(
        projectsSlice.actions.projectSettingChanged({
          projectId,
          setting,
          value: check.data,
        }),
      );
    }

    return { permitted: true };
  };

export type { ChangeProjectSettingResult };

export { changeProjectSetting };
