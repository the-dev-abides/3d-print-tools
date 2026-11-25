import { useState } from "react";

/*
 * Tells if the project screen showed the project with this identifier
 * before.
 * The project screen uses the result when the project does not exist. A
 * project that was open and does not exist now was removed, for example by
 * an undo. A project that was not open is a bad page address.
 */
export const useWasProjectOpen = (
  projectId: string,
  isThere: boolean,
): boolean => {
  const [openProjectId, setOpenProjectId] = useState("");

  if (isThere && openProjectId !== projectId) {
    setOpenProjectId(projectId);
  }

  return !isThere && openProjectId === projectId;
};
