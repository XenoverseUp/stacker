import { cn } from "@/lib/utils";
import type { ClassValue } from "clsx";

import {
  ContainerIcon,
  HandIcon,
  MousePointer2Icon,
  SliceIcon,
  SparklesIcon,
  TypeIcon,
} from "lucide-react";

import { motion } from "motion/react";
import { EditorTool, useEditorConfig } from "@/context/editor-config";
import { triggerEvent } from "@/hooks/useCustomEvent";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";

interface Props {
  className?: ClassValue;
}

interface Tool {
  id: EditorTool;
  label: string;
  Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  shortcut: string;
}

export const editorTools: Tool[] = [
  {
    id: EditorTool.Pointer,
    label: "Pointer",
    Icon: MousePointer2Icon,
    shortcut: "v",
  },
  { id: EditorTool.Move, label: "Move", Icon: HandIcon, shortcut: "h" },
  { id: EditorTool.Text, label: "Text", Icon: TypeIcon, shortcut: "t" },
  { id: EditorTool.Slice, label: "Slice", Icon: SliceIcon, shortcut: "s" },
];

export default function EditorToolbar({ className }: Props) {
  const { editorTool } = useEditorConfig();

  return (
    <div className={cn(className, "flex items-center gap-6")}>
      <div
        className={cn(
          "h-17 border rounded-full bg-white shadow-lg p-1.5 flex items-center gap-2 isolate",
        )}
      >
        <div className="flex items-center -space-x-4 h-full relative">
          {editorTools.map((tool) => (
            <ToolButton
              key={`editor-tool-${tool.id.toString()}`}
              tool={tool}
              active={editorTool.value === tool.id}
              onClick={() => triggerEvent("set-editor-tool", tool.id)}
            />
          ))}
        </div>
      </div>

      <div className="flex items-center gap-1.5">
        <Tooltip>
          <TooltipTrigger>
            <button className="aspect-[5/4] transition-all hover:bg-[#E8EDFF] active:bg-indigo-100 active:scale-95 bg-[#F0F2FF] h-12 rounded-full text-indigo-500 border-indigo-300 border shadow-lg flex items-center flex-col justify-center gap-1 border-b-4 active:border-b active:shadow-md">
              <SparklesIcon className="size-5" />
            </button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Actions</p>
          </TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger>
            <button className="aspect-[5/4] transition-all hover:bg-[#E8EDFF] active:bg-indigo-100 active:scale-95 bg-[#F0F2FF] h-12 rounded-full text-indigo-500 border-indigo-300 border shadow-lg flex items-center flex-col justify-center gap-1 border-b-4 active:border-b active:shadow-md">
              <ContainerIcon className="size-5" />
            </button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Tech Components</p>
          </TooltipContent>
        </Tooltip>
      </div>
    </div>
  );
}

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
      className={
        "h-full w-20 relative rounded-full flex items-center justify-center flex-col gap-[2px]"
      }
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
