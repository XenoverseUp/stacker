import { cn } from "@/lib/utils";
import type { ClassValue } from "clsx";

interface Props {
  className?: ClassValue;
}

export default function EditorSidebar({ className }: Props) {
  return (
    <aside className={cn(className, "backdrop-blur-lg p-5")}>
      <h1 className="font-semibold">
        Components <sup>6</sup>
      </h1>
    </aside>
  );
}
