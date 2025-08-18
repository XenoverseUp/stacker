import { useEventListener } from "@/hooks/useCustomEvent";
import { useState } from "react";

interface Props {
  title: string;
  onChange?: (newTitle: string) => void;
}

export default function ProjectTitle({ title, onChange }: Props) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(title);

  const handleBlur = () => {
    setEditing(false);
    onChange?.(value.trim() || "New Stack");
    setValue(value.trim() || "New Stack");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLHeadingElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleBlur();
    }
  };

  useEventListener("rename-document", () => setEditing(true));

  return (
    <div className="flex items-center gap-1 text-sm">
      <h2 className="text-muted-foreground flex items-center gap-1">
        Projects /
      </h2>
      {editing ? (
        <input
          autoFocus
          className="font-medium outline-none field-sizing-content text-indigo-600 px-1"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          onFocus={(e) => e.target.select()}
        />
      ) : (
        <h2
          className="font-medium select-none cursor-text px-1"
          onDoubleClick={() => setEditing(true)}
        >
          {value}
        </h2>
      )}
    </div>
  );
}
