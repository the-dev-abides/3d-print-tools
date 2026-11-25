import type { JSX } from "react";
import { FieldError } from "@/components/field-error";
import { Button } from "@/components/ui/button";
import { useImportProject } from "@/components/use-import-project";

/*
 * The control that imports a project from a JSON file.
 * The file input is not visible. The button opens its file dialog.
 */
export const ImportProjectControl = (): JSX.Element => {
  const { errorMessage, handleButtonClick, handleFileChange, inputRef } =
    useImportProject();

  return (
    <div className="flex flex-col gap-1">
      <Button onClick={handleButtonClick} variant="outline">
        Import project
      </Button>
      <input
        accept=".json,application/json"
        aria-label="Project file to import"
        className="hidden"
        onChange={handleFileChange}
        ref={inputRef}
        type="file"
      />
      <FieldError message={errorMessage} shown={errorMessage !== ""} />
    </div>
  );
};
