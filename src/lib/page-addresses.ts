// The page address that shows the project list or the first-start screen.
const startAddress = "/";

// The pattern of the page address of the enclosure calculator of a project.
const enclosureAddressPattern = "/projects/:projectId/enclosure";

// Gives the page address of the enclosure calculator of one project.
const enclosureAddress = (projectId: string): string =>
  `/projects/${encodeURIComponent(projectId)}/enclosure`;

export { enclosureAddress, enclosureAddressPattern, startAddress };
