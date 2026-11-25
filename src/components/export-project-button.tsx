import { useCallback } from "react";

import type { JSX } from "react";
import { Button } from "@/components/ui/button";
import { downloadJsonFile } from "@/lib/download-json-file";
import { useAppSelector } from "@/store/hooks";
import { selectProjectFile } from "@/store/selectors/project-file";

interface ExportProjectButtonProps {
  readonly projectId: string;
}

/*
 * The button that exports the open project.
 * The browser downloads one JSON file. The file name has the project name.
 */
export const ExportProjectButton = ({
  projectId,
}: ExportProjectButtonProps): JSX.Element => {
  const file = useAppSelector((state) => selectProjectFile(state, projectId));

  const handleClick = useCallback(() => {
    if (file) {
      downloadJsonFile(file.fileName, file.text);
    }
  }, [file]);

  return (
    <Button className="self-start" onClick={handleClick} variant="outline">
      Export
    </Button>
  );
};
