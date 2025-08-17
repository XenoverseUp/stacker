import { cn } from "@/lib/utils";
import type { ClassValue } from "clsx";

interface Props {
  className?: ClassValue;
}

export default function EditorFooter({ className }: Props) {
  return <footer className={cn(className)}></footer>;
}
