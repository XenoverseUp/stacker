import { cn } from "@/lib/utils";
import type { ClassValue } from "clsx";

import { ReactFlow, Background, BackgroundVariant } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import StrokedText from "./ui/stroked-text";
import { useEditorConfig } from "@/context/editor-config";

interface Props {
  className?: ClassValue;
}

export default function Editor({ className }: Props) {
  const config = useEditorConfig();

  return (
    <div className={cn(className, "relative")}>
      <div className="absolute bottom-16 left-16 space-y-1">
        <h1 className="text-3xl tracking-tight font-semibold">
          Create <StrokedText text="Tech Stack" /> for {config.title.value}
        </h1>
        <p className="text-sm text-foreground/80">
          Drag and drop components to define your technology stack.
        </p>
      </div>

      <ReactFlow
        proOptions={{ hideAttribution: true }}
        colorMode="light"
        onlyRenderVisibleElements
        panOnScroll
        selectionOnDrag
      >
        <Background variant={BackgroundVariant.Dots} />
      </ReactFlow>
    </div>
  );
}
