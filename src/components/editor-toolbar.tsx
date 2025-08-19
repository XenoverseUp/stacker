import { cn } from "@/lib/utils";
import type { ClassValue } from "clsx";

import { HandIcon, MousePointer2Icon, TypeIcon } from "lucide-react";

import { motion } from "motion/react";
import { EditorTool, useEditorConfig } from "@/context/editor-config";
import { triggerEvent } from "@/hooks/useCustomEvent";

interface Props {
  className?: ClassValue;
}

interface Tool {
  id: EditorTool;
  label: string;
  Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}

export const editorTools: Tool[] = [
  { id: EditorTool.Pointer, label: "Pointer", Icon: MousePointer2Icon },
  { id: EditorTool.Move, label: "Move", Icon: HandIcon },
  { id: EditorTool.Text, label: "Text", Icon: TypeIcon },
];

function ToolButton({
  tool,
  active,
  onClick,
}: {
  tool: Tool;
  active: boolean;
  onClick: () => void;
}) {
  const { Icon, label } = tool;

  return (
    <button
      onClick={onClick}
      className="h-full w-20 relative rounded-full flex items-center justify-center flex-col gap-[2px]"
    >
      <Icon
        className={cn("size-5 stroke-muted-foreground transition-transform", {
          "stroke-indigo-500 scale-105": active,
        })}
      />
      <span
        className={cn("text-xs text-muted-foreground", {
          "text-indigo-500 font-medium": active,
        })}
      >
        {label}
      </span>
      {active && (
        <motion.span
          layoutId="tool-selection"
          layoutCrossfade
          initial={false}
          className="absolute inset-0 rounded-full bg-accent/50 -z-10"
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 20,
          }}
        >
          <motion.span
            className="absolute inset-0 rounded-full bg-accent/50"
            initial={{ scaleX: 1.2, scaleY: 0.7 }}
            animate={{ scaleX: 1, scaleY: 1 }}
            transition={{
              type: "spring",
              stiffness: 250,
              damping: 15,
            }}
          />
        </motion.span>
      )}
    </button>
  );
}

export default function EditorToolbar({ className }: Props) {
  const config = useEditorConfig();

  return (
    <div
      className={cn(
        className,
        "h-17 border rounded-full bg-white shadow-md p-1.5 flex items-center",
      )}
    >
      <div className="flex items-center -space-x-4 h-full">
        {editorTools.map((tool) => (
          <ToolButton
            key={`editor-tool-${tool.id.toString()}`}
            tool={tool}
            active={config.editorTool.value === tool.id}
            onClick={() => triggerEvent("set-editor-tool", tool.id)}
          />
        ))}
      </div>
    </div>
  );
}
