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
import StrokedText from "./ui/stroked-text";
import { useState, useCallback } from "react";
import { useEditorConfig } from "@/context/editor-config";
import EditorBanner from "./editor-banner";
import EditorMenu from "./editor-menu";

interface Props {
  className?: ClassValue;
}

const initialNodes: Node[] = [
  { id: "1", data: { label: "Node 1" }, position: { x: 0, y: 0 } },
  { id: "2", data: { label: "Node 2" }, position: { x: 0, y: 100 } },
];

const initialEdges: Edge[] = [
  { id: "e1-2", source: "1", target: "2", animated: true },
];

export default function Editor({ className }: Props) {
  const config = useEditorConfig();

  const [nodes, setNodes] = useState<Node[]>(initialNodes);
  const [edges, setEdges] = useState<Edge[]>(initialEdges);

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
      <EditorMenu className="absolute top-4 left-4" />

      <EditorBanner className="absolute bottom-16 left-16" />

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
    </div>
  );
}
