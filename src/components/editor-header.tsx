import { cn } from "@/lib/utils";
import type { ClassValue } from "clsx";
import Logo from "./ui/logo";
import { useEditorConfig } from "@/context/editor-config";
import { Button } from "./ui/button";
import { PlayIcon, ZapIcon } from "lucide-react";
import ProjectTitle from "./ui/project-title";
import { Badge } from "./ui/badge";

interface Props {
  className?: ClassValue;
}

export default function EditorHeader({ className }: Props) {
  const config = useEditorConfig();

  return (
    <header className={cn(className, "flex items-center px-5 justify-between")}>
      <div className="flex items-center gap-2">
        <Logo />
        <Badge variant="secondary">
          <ZapIcon
            className="-ms-0.5 opacity-60"
            size={12}
            aria-hidden="true"
          />
          Beta
        </Badge>
      </div>

      <ProjectTitle
        title={config.title.value}
        onChange={config.title.setValue}
      />

      <div className="flex items-center gap-2">
        <Button size="sm" variant="plain">
          <PlayIcon className="size-4 fill-white" />
          Export
        </Button>
      </div>
    </header>
  );
}
