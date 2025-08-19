import Editor from "@/components/editor";
import EditorFooter from "@/components/editor-footer";
import EditorHeader from "@/components/editor-header";
import EditorSidebar from "@/components/editor-sidebar";
import { EditorConfigProvider } from "@/context/editor-config";
import { createFileRoute } from "@tanstack/react-router";
import { ReactFlowProvider } from "@xyflow/react";

import "@xyflow/react/dist/style.css";

export const Route = createFileRoute("/")({
  component: App,
});

function App() {
  return (
    <ReactFlowProvider>
      <EditorConfigProvider>
        <div className="w-screen h-screen max-w-screen relative grid grid-cols-1 grid-rows-[48px_1fr_28px] overflow-hidden">
          <EditorHeader className="border-b" />
          <Editor />
          <EditorSidebar className="absolute right-0 top-12 bottom-7 w-80" />
          <EditorFooter className="col-span-full border-t" />
        </div>
      </EditorConfigProvider>
    </ReactFlowProvider>
  );
}
