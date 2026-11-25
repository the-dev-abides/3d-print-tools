import { useCallback, useRef, useState } from "react";
import { useNavigate } from "react-router";

import type { ChangeEvent, RefObject } from "react";
import { enclosureAddress } from "@/lib/page-addresses";
import { useAppDispatch } from "@/store/hooks";
import { importProject } from "@/store/operations/import-project";

import type { ProjectFileProblem } from "@/store/project-file";

interface ImportProject {
  // The error message of the last import. It is empty if there is no error.
  readonly errorMessage: string;
  readonly handleButtonClick: () => void;
  readonly handleFileChange: (event: ChangeEvent<HTMLInputElement>) => void;
  readonly inputRef: RefObject<HTMLInputElement | null>;
}

const noError = "";

const notReadableMessage = "The app cannot read this file.";

const problemMessages: Record<ProjectFileProblem, string> = {
  notJson: "This file is not a project file. It does not contain JSON.",
  notProject:
    "This file is not a valid project file. A field is missing or has a value that is not permitted.",
  unknownSchemaVersion:
    "This project file has a schema version that the app does not know.",
};

/*
 * The view state and the handlers of the import control.
 * The button opens the file dialog of the browser. Then the hook reads the
 * file and gives the text to the import operation.
 * After an import, the app opens the imported project.
 * A file that is not valid gives an error message and changes no data.
 */
export const useImportProject = (): ImportProject => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const [errorMessage, setErrorMessage] = useState(noError);

  const importFile = useCallback(
    async (file: File) => {
      const result = dispatch(importProject(await file.text()));

      if (!result.imported) {
        setErrorMessage(problemMessages[result.problem]);

        return;
      }

      setErrorMessage(noError);
      await navigate(enclosureAddress(result.projectId));
    },
    [dispatch, navigate],
  );

  const handleFileChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const input = event.currentTarget;
      const [file] = input.files ?? [];

      // An empty value lets the user select the same file again.
      input.value = "";

      if (file) {
        importFile(file).catch(() => {
          setErrorMessage(notReadableMessage);
        });
      }
    },
    [importFile],
  );

  const handleButtonClick = useCallback(() => {
    inputRef.current?.click();
  }, []);

  return { errorMessage, handleButtonClick, handleFileChange, inputRef };
};
