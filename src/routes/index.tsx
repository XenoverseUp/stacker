import Editor from "@/components/editor";
import EditorFooter from "@/components/editor-footer";
import EditorHeader from "@/components/editor-header";
import EditorSidebar from "@/components/editor-sidebar";
import { EditorConfigProvider } from "@/context/editor-config";
import { createFileRoute } from "@tanstack/react-router";

import "@xyflow/react/dist/style.css";

export const Route = createFileRoute("/")({
  component: App,
});

function App() {
  return (
    <EditorConfigProvider>
      <div className="w-screen h-screen grid grid-cols-1 grid-rows-[48px_1fr_24px]">
        <EditorHeader className="border-b" />

        <Editor />
        <EditorSidebar className="absolute right-4 top-16 bottom-10 w-72 border rounded-lg" />
        <EditorFooter className="col-span-full border-t" />
      </div>
    </EditorConfigProvider>
  );
}
