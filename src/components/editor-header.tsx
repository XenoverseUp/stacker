import { cn } from "@/lib/utils";
import type { ClassValue } from "clsx";
import Logo from "./ui/logo";
import { useEditorConfig } from "@/context/editor-config";
import ProjectTitle from "./ui/project-title";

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

      <div className="h-8 w-16 bg-accent rounded"></div>
    </header>
  );
}
