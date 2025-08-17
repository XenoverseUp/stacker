import { Outlet, createRootRoute } from "@tanstack/react-router";
import { ReactFlowProvider } from "@xyflow/react";

export const Route = createRootRoute({
  component: () => (
    <>
      <ReactFlowProvider>
        <Outlet />
      </ReactFlowProvider>
    </>
  ),
});
