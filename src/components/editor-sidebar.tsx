import { useEditorConfig } from "@/context/editor-config";
import { cn } from "@/lib/utils";
import type { ClassValue } from "clsx";
import { BlocksIcon, PanelRightCloseIcon, PanelRightIcon } from "lucide-react";
import { motion, type Transition, type Variants } from "motion/react";
import { useHotkeys } from "react-hotkeys-hook";

interface Props {
  className?: ClassValue;
}

const sidebarVariants: Variants = {
  open: { x: "0%" },
  closed: { x: "100%" },
};

const innerSidebarVariants: Variants = {
  open: { x: "0%" },
  closed: { x: "25%" },
};

const transition: Transition = {
  type: "spring",
  damping: 12,
  mass: 0.4,
};

export default function EditorSidebar({ className }: Props) {
  const config = useEditorConfig();

  useHotkeys("ctrl+b", () => config.sidebarOpen.setValue((val) => !val));

  return (
    <motion.aside
      variants={sidebarVariants}
      animate={config.sidebarOpen.value ? "open" : "closed"}
      transition={transition}
      className={cn(className)}
    >
      <Toolbar />

      <motion.div
        variants={innerSidebarVariants}
        animate={config.sidebarOpen.value ? "open" : "closed"}
        transition={transition}
        className="p-5 border-l size-full flex items-center justify-center bg-accent"
      >
        <p className="items-center gap-1 flex text-muted-foreground">
          <BlocksIcon className="size-4" />
          Components
        </p>
      </motion.div>
    </motion.aside>
  );
}

function Toolbar() {
  const config = useEditorConfig();

  return (
    <div className="flex flex-col absolute right-full pr-3 bottom-3">
      <button
        onClick={() => config.sidebarOpen.setValue(!config.sidebarOpen.value)}
        className="p-2 bg-white border hover:bg-neutral-50 text-indigo-500 active:bg-neutral-100 active:scale-95 transition-all rounded shadow-lg"
      >
        {config.sidebarOpen.value ? (
          <PanelRightCloseIcon className="size-4" />
        ) : (
          <PanelRightIcon className="size-4" />
        )}
      </button>
    </div>
  );
}
