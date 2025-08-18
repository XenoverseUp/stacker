import { useEditorConfig } from "@/context/editor-config";
import { useReactFlow, useViewport } from "@xyflow/react";
import { useCallback } from "react";

export default function useCanvas() {
  const flow = useReactFlow();
  const config = useEditorConfig();
  const { zoom } = useViewport();

  const zoomOut = useCallback(
    () => flow.zoomOut({ duration: 200, interpolate: "linear" }),
    [],
  );

  const zoomIn = useCallback(
    () => flow.zoomIn({ duration: 200, interpolate: "linear" }),
    [],
  );

  const fitView = useCallback(
    () =>
      flow.fitView({
        duration: 200,
        interpolate: "smooth",

        padding: {
          right: config.sidebarOpen.value ? 320 : 0,
        },
      }),
    [],
  );

  return { zoomIn, zoomOut, fitView, zoom };
}
