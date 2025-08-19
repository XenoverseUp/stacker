import { EditorTool, useEditorConfig } from "@/context/editor-config";
import { cn } from "@/lib/utils";
import { useViewport } from "@xyflow/react";

import type { ClassValue } from "clsx";
import { BoxIcon } from "lucide-react";
import { editorTools } from "./editor-toolbar";

interface Props {
  className?: ClassValue;
}

export default function EditorFooter({ className }: Props) {
  const { x, y, zoom } = useViewport();
  const { editorTool } = useEditorConfig();

  const Icon = editorTools.find((item) => item.id === editorTool.value)!.Icon;

  return (
    <footer className={cn(className, "px-4 flex items-center justify-between")}>
      <div className="flex items-center gap-2">
        <div className="flex items-center mr-3 gap-1">
          <BoxIcon className="size-3 " />
          <p className="text-xs">Transform</p>
        </div>
        <p className="text-xs text-muted-foreground min-w-10">
          <span className="font-semibold">X:</span> {x.toFixed(0)}
        </p>
        <p className="text-xs text-muted-foreground min-w-10">
          <span className="font-semibold">Y:</span> {y.toFixed(0)}
        </p>
        <p className="text-xs text-muted-foreground min-w-10">
          <span className="font-semibold">Z:</span> {zoom.toFixed(2)}
        </p>
      </div>

      <div className="flex items-center gap-1">
        <Icon className="size-3" />
        <p className="text-xs">{EditorTool[editorTool.value]} Tool</p>
      </div>
    </footer>
  );
}
