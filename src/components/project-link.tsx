import { NavLink } from "react-router";

import type { JSX } from "react";
import { enclosureAddress } from "@/lib/page-addresses";

import type { Project } from "@/store/project";

interface ProjectLinkProps {
  readonly project: Project;
}

// One line of the sidebar. It opens one project.
export const ProjectLink = ({ project }: ProjectLinkProps): JSX.Element => (
  <li>
    <NavLink
      className="block truncate rounded-lg px-2.5 py-1.5 text-sm hover:bg-muted aria-[current=page]:bg-muted aria-[current=page]:font-medium"
      to={enclosureAddress(project.id)}
    >
      {project.name}
    </NavLink>
  </li>
);
