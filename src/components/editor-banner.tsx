import type { ClassValue } from "clsx";
import StrokedText from "./ui/stroked-text";
import { cn } from "@/lib/utils";

interface Props {
  className?: ClassValue;
}

export default function EditorBanner({ className }: Props) {
  return (
    <div className={cn(className, "space-y-1 z-10 pointer-events-none")}>
      <h1 className="text-3xl tracking-tight font-semibold">
        Define <StrokedText text="Your Stack" />.
      </h1>
      <p className="text-sm text-foreground/80">
        Drag and drop components to define your technology stack.
      </p>
    </div>
  );
}
