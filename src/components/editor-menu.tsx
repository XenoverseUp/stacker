import { cn } from "@/lib/utils";
import type { ClassValue } from "clsx";
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "@/components/ui/menubar";
import {
  FileImageIcon,
  FilePenIcon,
  FolderInputIcon,
  FolderOpenIcon,
  GlobeIcon,
  SaveIcon,
  ScanEye,
  Share2Icon,
  SplineIcon,
  ZoomInIcon,
  ZoomOutIcon,
  BrushCleaningIcon,
  Undo2Icon,
  Redo2Icon,
  PenToolIcon,
  MousePointer2Icon,
  HandIcon,
  TypeIcon,
} from "lucide-react";
import { DiscordIcon, GithubIcon, XIcon } from "./ui/icons";
import { triggerEvent } from "@/hooks/useCustomEvent";
import { EditorTool } from "@/context/editor-config";

interface Props {
  className?: ClassValue;
}

export default function EditorMenu({ className }: Props) {
  return (
    <div className={cn(className, "z-10")}>
      <Menubar>
        <MenubarMenu>
          {/* File Menu */}

          <MenubarTrigger>File</MenubarTrigger>

          <MenubarContent>
            <MenubarItem>
              <FolderOpenIcon />
              Open <MenubarShortcut>⌘O</MenubarShortcut>
            </MenubarItem>

            <MenubarItem>
              <SaveIcon />
              Save as... <MenubarShortcut>⌘S</MenubarShortcut>
            </MenubarItem>

            <MenubarSub>
              <MenubarSubTrigger>
                <FolderInputIcon />
                Export to
              </MenubarSubTrigger>
              <MenubarSubContent>
                <MenubarLabel>Formats</MenubarLabel>
                <MenubarItem>
                  <FileImageIcon />
                  Image
                </MenubarItem>
                <MenubarItem>
                  <SplineIcon />
                  Vector
                </MenubarItem>
                <MenubarItem>
                  <GlobeIcon />
                  Web
                </MenubarItem>
              </MenubarSubContent>
            </MenubarSub>

            <MenubarSeparator />
            <MenubarItem>
              <Share2Icon />
              Share
            </MenubarItem>
            <MenubarSeparator />
            <MenubarItem>Collaborate</MenubarItem>
            <MenubarItem>Save on Cloud</MenubarItem>
          </MenubarContent>
        </MenubarMenu>

        {/* Edit Menu */}

        <MenubarMenu>
          <MenubarTrigger>Edit</MenubarTrigger>
          <MenubarContent>
            <MenubarLabel>Document</MenubarLabel>
            <MenubarItem onClick={() => triggerEvent("rename-document")}>
              <FilePenIcon /> Rename
            </MenubarItem>
            <MenubarItem onClick={() => triggerEvent("clear-document")}>
              <BrushCleaningIcon />
              Clear All
            </MenubarItem>
            <MenubarSeparator />
            <MenubarSub>
              <MenubarSubTrigger>
                <PenToolIcon />
                Tool
              </MenubarSubTrigger>
              <MenubarSubContent>
                <MenubarLabel>Tools</MenubarLabel>
                <MenubarItem
                  onClick={() =>
                    triggerEvent("set-editor-tool", EditorTool.Pointer)
                  }
                >
                  <MousePointer2Icon />
                  Pointer
                  <MenubarShortcut>V</MenubarShortcut>
                </MenubarItem>
                <MenubarItem
                  onClick={() =>
                    triggerEvent("set-editor-tool", EditorTool.Move)
                  }
                >
                  <HandIcon />
                  Move <MenubarShortcut>H</MenubarShortcut>
                </MenubarItem>
                <MenubarItem
                  onClick={() =>
                    triggerEvent("set-editor-tool", EditorTool.Text)
                  }
                >
                  <TypeIcon />
                  Text <MenubarShortcut>T</MenubarShortcut>
                </MenubarItem>
              </MenubarSubContent>
            </MenubarSub>
            <MenubarItem onClick={() => triggerEvent("undo")}>
              <Undo2Icon />
              Undo
            </MenubarItem>
            <MenubarItem onClick={() => triggerEvent("redo")}>
              <Redo2Icon />
              Redo
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>

        {/* View Menu */}

        <MenubarMenu>
          <MenubarTrigger>View</MenubarTrigger>
          <MenubarContent>
            <MenubarItem onClick={() => triggerEvent("zoom-in")}>
              <ZoomInIcon />
              Zoom In
            </MenubarItem>
            <MenubarItem onClick={() => triggerEvent("zoom-out")}>
              <ZoomOutIcon />
              Zoom Out
            </MenubarItem>
            <MenubarItem onClick={() => triggerEvent("fit-view")}>
              <ScanEye />
              Fit View
            </MenubarItem>
            <MenubarSeparator />
            <MenubarItem onClick={() => triggerEvent("toggle-sidebar")}>
              Toggle Right Panel <MenubarShortcut>⌘B</MenubarShortcut>
            </MenubarItem>
            <MenubarItem>
              Command Palette <MenubarShortcut>⌘K</MenubarShortcut>
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>

        {/* Help Menu */}

        <MenubarMenu>
          <MenubarTrigger>Help</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>
              <GithubIcon />
              GitHub
            </MenubarItem>

            <MenubarItem>
              <XIcon /> Follow on X
            </MenubarItem>

            <MenubarItem>
              <DiscordIcon /> Discord
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
    </div>
  );
}
