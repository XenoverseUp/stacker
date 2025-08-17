import { cn } from "@/lib/utils";
import type { ClassValue } from "clsx";
import Logo from "./ui/logo";
import { useEditorConfig } from "@/context/editor-config";
import ProjectTitle from "./ui/project-title";
import { Button } from "./ui/button";
import { PlayIcon } from "lucide-react";

interface Props {
  className?: ClassValue;
}

export default function EditorHeader({ className }: Props) {
  const config = useEditorConfig();

  return (
    <header className={cn(className, "flex items-center px-5 justify-between")}>
      <Logo />

      <ProjectTitle
        title={config.title.value}
        onChange={config.title.setValue}
      />

      <div className="flex items-center gap-2">
        <Button size="sm" variant="filled">
          <PlayIcon className="size-4 fill-white" />
          Export
        </Button>
      </div>
    </header>
  );
}
