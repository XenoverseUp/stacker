import type { EditorTool } from "@/context/editor-config";
import { useEffect } from "react";

export interface CustomEvents {
  "toggle-sidebar": undefined;
  "rename-document": undefined;
  "clear-document": undefined;
  "zoom-in": undefined;
  "zoom-out": undefined;
  "fit-view": undefined;
  "set-editor-tool": EditorTool;
  undo: undefined;
  redo: undefined;
}

export const triggerEvent = <EventName extends keyof CustomEvents>(
  eventName: EventName,
  ...[data]: CustomEvents[EventName] extends undefined
    ? []
    : [CustomEvents[EventName]]
) => {
  const event = new CustomEvent(eventName, {
    detail: data as CustomEvents[EventName],
  });
  document.dispatchEvent(event);
};

export function useEventListener<T extends keyof CustomEvents>(
  eventName: T,
  handler: CustomEvents[T] extends undefined
    ? () => void
    : (detail: CustomEvents[T]) => void,
) {
  useEffect(() => {
    const eventHandler = (event: Event) => {
      const customEvent = event as CustomEvent<CustomEvents[T]>;
      if (customEvent.detail === undefined) (handler as () => void)();
      else (handler as (detail: CustomEvents[T]) => void)(customEvent.detail);
    };

    document.addEventListener(eventName, eventHandler as EventListener);
    return () => {
      document.removeEventListener(eventName, eventHandler as EventListener);
    };
  }, [eventName, handler]);
}
