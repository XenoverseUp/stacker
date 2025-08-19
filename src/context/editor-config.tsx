import {
  createContext,
  useContext,
  useState,
  type ReactNode,
  type Dispatch,
  type SetStateAction,
  useCallback,
} from "react";

import { useLocalStorage } from "@uidotdev/usehooks";
import { useEventListener } from "@/hooks/useCustomEvent";

import { useReactFlow } from "@xyflow/react";

const defaults = {
  title: "New Stack",
  sidebarOpen: true,
};

type Defaults = typeof defaults;

type Context = {
  [K in keyof Defaults]: {
    value: Defaults[K];
    setValue: Dispatch<SetStateAction<Defaults[K]>>;
  };
};

const EditorContext = createContext<Context | undefined>(undefined);

export function EditorConfigProvider({
  children,
  ...passedDefaults
}: { children: ReactNode } & Partial<Defaults>) {
  const [title, setTitle] = useState(passedDefaults.title ?? defaults.title);
  const [sidebarOpen, setSidebarOpen] = useLocalStorage(
    "stacker-sidebar",
    passedDefaults.sidebarOpen ?? defaults.sidebarOpen,
  );

  const contextValue = {
    title: { value: title, setValue: setTitle },
    sidebarOpen: { value: sidebarOpen, setValue: setSidebarOpen },
  } as Context;

  const flow = useReactFlow();

  const toggleSidebar = useCallback(() => {
    setSidebarOpen((val) => !val);
  }, [sidebarOpen]);

  const zoomOut = useCallback(
    () => flow.zoomOut({ duration: 200, interpolate: "linear" }),
    [],
  );

  const zoomIn = useCallback(
    () => flow.zoomIn({ duration: 200, interpolate: "linear" }),
    [],
  );

  const fitView = useCallback(
    () =>
      flow.fitView({
        duration: 200,
        interpolate: "smooth",

        padding: {
          right: sidebarOpen ? 320 : 0,
        },
      }),
    [],
  );

  useEventListener("toggle-sidebar", toggleSidebar);
  useEventListener("zoom-in", zoomIn);
  useEventListener("zoom-out", zoomOut);
  useEventListener("fit-view", fitView);

  return (
    <EditorContext.Provider value={contextValue}>
      {children}
    </EditorContext.Provider>
  );
}

export function useEditorConfig() {
  const context = useContext(EditorContext);
  if (!context) {
    throw new Error(
      "useEditorConfig must be used within an EditorConfigProvider",
    );
  }
  return context;
}
