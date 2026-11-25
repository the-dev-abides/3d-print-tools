import type { RouteObject } from "react-router";
import { enclosureAddressPattern, startAddress } from "@/lib/page-addresses";
import { AppLayout } from "@/screens/app-layout";
import { NotFoundScreen } from "@/screens/not-found-screen";
import { ProjectScreen } from "@/screens/project-screen";
import { StartScreen } from "@/screens/start-screen";

// The map from each page address to its screen.
export const routes: RouteObject[] = [
  {
    children: [
      { element: <StartScreen />, index: true },
      { element: <ProjectScreen />, path: enclosureAddressPattern },
      {
        element: <NotFoundScreen message="This page does not exist." />,
        path: "*",
      },
    ],
    element: <AppLayout />,
    path: startAddress,
  },
];
