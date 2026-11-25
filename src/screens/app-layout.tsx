import { Outlet } from "react-router";

import type { JSX } from "react";
import { AppHeader } from "@/components/app-header";
import { MessageArea } from "@/components/message-area";
import { ProjectSidebar } from "@/components/project-sidebar";

// The frame of each screen: the header, the sidebar, and the open screen.
export const AppLayout = (): JSX.Element => (
  <div className="grid min-h-svh grid-cols-[auto_1fr] grid-rows-[auto_1fr]">
    <AppHeader />
    <ProjectSidebar />
    <main className="col-start-2 p-6">
      <Outlet />
    </main>
    <MessageArea />
  </div>
);
