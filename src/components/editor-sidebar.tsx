import { useEditorConfig } from "@/context/editor-config";

import { triggerEvent } from "@/hooks/useCustomEvent";
import { cn, map } from "@/lib/utils";
import { useViewport } from "@xyflow/react";

import type { ClassValue } from "clsx";
import {
  BlocksIcon,
  MinusIcon,
  PanelRightCloseIcon,
  PanelRightIcon,
  PlusIcon,
  ScanEyeIcon,
} from "lucide-react";
import { motion, type Transition, type Variants } from "motion/react";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";

interface Props {
  className?: ClassValue;
}

const sidebarVariants: Variants = {
  open: { x: "0%" },
  closed: { x: "100%" },
};

const innerSidebarVariants: Variants = {
  open: { x: "0%" },
  closed: { x: "33%" },
};

const transition: Transition = {
  type: "spring",
  damping: 12,
  mass: 0.4,
};

export default function EditorSidebar({ className }: Props) {
  const { sidebarOpen } = useEditorConfig();

  return (
    <motion.aside
      variants={sidebarVariants}
      animate={sidebarOpen.value ? "open" : "closed"}
      transition={transition}
      initial={false}
      className={cn(className)}
    >
      <Toolbar />

      <motion.div
        variants={innerSidebarVariants}
        animate={sidebarOpen.value ? "open" : "closed"}
        transition={transition}
        initial={false}
        className="p-5 border-l size-full flex items-center justify-center bg-neutral-50"
      >
        <p className="items-center gap-1 flex flex-col text-muted-foreground">
          <BlocksIcon className="size-6" strokeWidth={1.2} />
          Components
        </p>
      </motion.div>
    </motion.aside>
  );
}

function Toolbar() {
  const { sidebarOpen } = useEditorConfig();
  const { zoom } = useViewport();

  return (
    <div className="flex flex-col gap-2 absolute right-full pr-3 bottom-3">
      {/* Zoom Handles */}
      <div className="rounded-lg flex-col flex overflow-hidden shadow-lg border">
        <button
          onClick={() => triggerEvent("zoom-in")}
          className="p-2 bg-white hover:bg-neutral-50 text-indigo-500 group active:bg-neutral-100 transition-all"
        >
          <PlusIcon className="size-4 group-active:active:scale-95 transition-transform" />
        </button>

        <p className="bg-accent text-center text-xs py-2 text-indigo-500">
          {Math.round(map(zoom, [0.5, 2], [0, 100]))}
        </p>

        <button
          onClick={() => triggerEvent("zoom-out")}
          className="p-2 bg-white group hover:bg-neutral-50 text-indigo-500 active:bg-neutral-100 transition-all"
        >
          <MinusIcon className="size-4 group-active:active:scale-95 transition-transform" />
        </button>
      </div>

      {/* Fit View */}

      <Tooltip delayDuration={700}>
        <TooltipTrigger>
          <button
            onClick={() => triggerEvent("fit-view")}
            className="p-2 bg-white border hover:bg-neutral-50 text-indigo-500 active:bg-neutral-100 active:scale-95 transition-all rounded-lg shadow-lg"
          >
            <ScanEyeIcon className="size-4" />
          </button>
        </TooltipTrigger>
        <TooltipContent side="left">Fit View</TooltipContent>
      </Tooltip>

      {/* Sidebar Toggle */}
      <Tooltip delayDuration={700}>
        <TooltipTrigger>
          <button
            onClick={() => triggerEvent("toggle-sidebar")}
            className="p-2 bg-white border hover:bg-neutral-50 text-indigo-500 active:bg-neutral-100 active:scale-95 transition-all rounded-lg shadow-lg"
          >
            {sidebarOpen.value ? (
              <PanelRightCloseIcon className="size-4" />
            ) : (
              <PanelRightIcon className="size-4" />
            )}
          </button>
        </TooltipTrigger>
        <TooltipContent side="left">Toggle Sidebar</TooltipContent>
      </Tooltip>
    </div>
  );
}
