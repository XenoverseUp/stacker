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
import { useHotkeys } from "react-hotkeys-hook";

export enum EditorTool {
  Pointer = 0,
  Move = 1,
  Text = 2,
  Slice = 3,
}

const defaults = {
  title: "New Stack",
  sidebarOpen: true,
  editorTool: EditorTool.Pointer,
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
}: { children: ReactNode } & Partial<Defaults>) {
  const [title, setTitle] = useState(defaults.title);
  const [sidebarOpen, setSidebarOpen] = useLocalStorage(
    "stacker-sidebar",
    defaults.sidebarOpen,
  );
  const [editorTool, setEditorTool] = useState<EditorTool>(defaults.editorTool);

  const contextValue = {
    title: { value: title, setValue: setTitle },
    sidebarOpen: { value: sidebarOpen, setValue: setSidebarOpen },
    editorTool: { value: editorTool, setValue: setEditorTool },
  } as Context;

  const flow = useReactFlow();

  const toggleSidebar = useCallback(() => {
    setSidebarOpen((val) => !val);
  }, [setSidebarOpen]);

  const zoomOut = useCallback(
    () => flow.zoomOut({ duration: 200, interpolate: "linear" }),
    [flow],
  );

  const zoomIn = useCallback(
    () => flow.zoomIn({ duration: 200, interpolate: "linear" }),
    [flow],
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
    [flow, sidebarOpen],
  );

  useEventListener("toggle-sidebar", toggleSidebar);
  useEventListener("zoom-in", zoomIn);
  useEventListener("zoom-out", zoomOut);
  useEventListener("fit-view", fitView);
  useEventListener("set-editor-tool", setEditorTool);

  useHotkeys("ctrl+b", toggleSidebar);
  useHotkeys("v", () => setEditorTool(EditorTool.Pointer));
  useHotkeys("h", () => setEditorTool(EditorTool.Move));
  useHotkeys("t", () => setEditorTool(EditorTool.Text));
  useHotkeys("s", () => setEditorTool(EditorTool.Slice));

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
