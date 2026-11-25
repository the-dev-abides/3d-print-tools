import { selectProjectFile } from "@/store/selectors/project-file";

import type { AppStore } from "@/store/store";

// Gives the text of the project file of one project for a test.
const exportProject = (store: AppStore, projectId: string): string => {
  const file = selectProjectFile(store.getState(), projectId);

  if (!file) {
    throw new Error("The project does not exist.");
  }

  return file.text;
};

// Changes one property of an object. The result can be "no property".
type ChangeProperty = (value: unknown) => unknown[];

const changeEach = (
  value: unknown,
  name: string,
  change: ChangeProperty,
): unknown => {
  if (Array.isArray(value)) {
    return value.map((item: unknown) => changeEach(item, name, change));
  }

  if (typeof value !== "object" || value === null) {
    return value;
  }

  return Object.fromEntries(
    Object.entries(value).flatMap(([key, item]) => {
      if (key === name) {
        return change(item).map((changed) => [key, changed]);
      }

      return [[key, changeEach(item, name, change)]];
    }),
  );
};

const changeText = (
  text: string,
  name: string,
  change: ChangeProperty,
): string => {
  const value: unknown = JSON.parse(text);

  return JSON.stringify(changeEach(value, name, change));
};

/*
 * Gives the text of a project file with a different value for a field.
 * The function changes each property that has the name of the field. Thus a
 * test must know the name of a field, but not its location in the file.
 */
const withFieldValue = (text: string, name: string, value: unknown): string =>
  changeText(text, name, () => [value]);

// Gives the text of a project file without a field.
const withoutField = (text: string, name: string): string =>
  changeText(text, name, () => []);

export { exportProject, withFieldValue, withoutField };
