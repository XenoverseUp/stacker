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
  addEdge,
  type OnConnect,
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

const initialNodes = [
  { id: "n1", position: { x: 0, y: 0 }, data: { label: "Node 1" } },
  { id: "n2", position: { x: 0, y: 100 }, data: { label: "Node 2" } },
];
const initialEdges: Edge[] = [
  { id: "n1-n2", source: "n1", target: "n2", animated: true },
];

export default function Editor({ className }: Props) {
  const { sidebarOpen } = useEditorConfig();

  const [nodes, setNodes] = useState<Node[]>(initialNodes);
  const [edges, setEdges] = useState<Edge[]>(initialEdges);

  const onNodesChange: OnNodesChange = useCallback(
    (changes) =>
      setNodes((nodesSnapshot) => applyNodeChanges(changes, nodesSnapshot)),
    [],
  );
  const onEdgesChange: OnEdgesChange = useCallback(
    (changes) =>
      setEdges((edgesSnapshot) => applyEdgeChanges(changes, edgesSnapshot)),
    [],
  );
  const onConnect: OnConnect = useCallback(
    (params) => setEdges((edgesSnapshot) => addEdge(params, edgesSnapshot)),
    [],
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
        onConnect={onConnect}
        fitViewOptions={{
          padding: { right: sidebarOpen.value ? 320 : 0 },
          interpolate: "smooth",
        }}
      >
        <Background variant={BackgroundVariant.Dots} />
      </ReactFlow>

      <EditorToolbar className="absolute bottom-10 left-1/2 -translate-x-1/2" />
    </div>
  );
}
