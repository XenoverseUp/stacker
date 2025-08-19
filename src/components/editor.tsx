import { cn } from "@/lib/utils";
import type { ClassValue } from "clsx";

import {
  ReactFlow,
  Background,
  BackgroundVariant,
  applyEdgeChanges,
  applyNodeChanges,
  type Edge,
  type OnNodesChange,
  type OnEdgesChange,
  type Node,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

import { useState, useCallback } from "react";
import { useEditorConfig } from "@/context/editor-config";
import EditorBanner from "./editor-banner";
import EditorMenu from "./editor-menu";
import EditorToolbar from "./editor-toolbar";

interface Props {
  className?: ClassValue;
}

export default function Editor({ className }: Props) {
  const config = useEditorConfig();

  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);

  const onNodesChange: OnNodesChange = useCallback(
    (changes) => setNodes((nds) => applyNodeChanges(changes, nds)),
    [setNodes],
  );
  const onEdgesChange: OnEdgesChange = useCallback(
    (changes) => setEdges((eds) => applyEdgeChanges(changes, eds)),
    [setEdges],
  );

  return (
    <div className={cn(className, "relative")}>
      <EditorMenu className="absolute top-2 left-4" />

      <EditorBanner className="absolute bottom-16 left-16 hidden" />

      <ReactFlow
        proOptions={{ hideAttribution: true }}
        colorMode="light"
        onlyRenderVisibleElements
        panOnScroll
        fitView
        selectionOnDrag
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        fitViewOptions={{
          padding: {
            right: config.sidebarOpen.value ? 320 : 0,
          },
          interpolate: "smooth",
        }}
      >
        <Background variant={BackgroundVariant.Dots} />
      </ReactFlow>

      <EditorToolbar className="absolute bottom-10 left-1/2 -translate-x-1/2" />
    </div>
  );
}
