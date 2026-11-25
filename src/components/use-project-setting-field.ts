import { useCallback, useState } from "react";

import type { ChangeEvent, KeyboardEvent } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { changeProjectSetting } from "@/store/operations/change-project-setting";
import { selectProjectSettings } from "@/store/selectors/project-settings";

import type { ProjectSettingName } from "@/store/reducers/project-setting-changed";

interface ProjectSettingFieldOptions {
  readonly projectId: string;
  readonly setting: ProjectSettingName;
}

interface ProjectSettingFieldState {
  // Applies the typed text. A field with no typed text does nothing.
  readonly handleBlur: () => void;
  readonly handleChange: (event: ChangeEvent<HTMLInputElement>) => void;
  readonly handleKeyDown: (event: KeyboardEvent<HTMLInputElement>) => void;
  readonly isRefused: boolean;
  readonly value: string;
}

/*
 * The state of one project setting field.
 * The typed text is view state. It goes into the store when the user presses
 * Enter or leaves the field. A value that is not permitted stays in the field
 * with an error, and the store does not change.
 * With no typed text, the field shows the value from the store. Thus the
 * field follows an undo.
 */
export const useProjectSettingField = ({
  projectId,
  setting,
}: ProjectSettingFieldOptions): ProjectSettingFieldState => {
  const dispatch = useAppDispatch();
  const savedText = useAppSelector(
    (state) => selectProjectSettings(state, projectId)?.[setting] ?? "",
  );
  const [typedText, setTypedText] = useState<string | null>(null);
  const [isRefused, setIsRefused] = useState(false);

  const apply = useCallback(() => {
    if (typedText === null) {
      return;
    }

    const { permitted } = dispatch(
      changeProjectSetting(projectId, setting, typedText),
    );

    setIsRefused(!permitted);

    if (permitted) {
      setTypedText(null);
    }
  }, [dispatch, projectId, setting, typedText]);

  const handleChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setTypedText(event.target.value);
  }, []);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLInputElement>) => {
      if (event.key === "Enter") {
        apply();
      }
    },
    [apply],
  );

  return {
    handleBlur: apply,
    handleChange,
    handleKeyDown,
    isRefused,
    value: typedText ?? savedText,
  };
};
