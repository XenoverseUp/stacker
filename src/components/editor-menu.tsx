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
  FolderInputIcon,
  FolderOpenIcon,
  GlobeIcon,
  SaveIcon,
  ScanEye,
  Share2Icon,
  SplineIcon,
  ZoomInIcon,
  ZoomOutIcon,
} from "lucide-react";
import { DiscordIcon, GithubIcon, StackerIcon, XIcon } from "./ui/icons";
import { triggerCustomEvent } from "@/hooks/useCustomEvent";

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
            <MenubarItem>Rename</MenubarItem>
            <MenubarItem>Clear All</MenubarItem>
            <MenubarSeparator />
            <MenubarItem>Undo</MenubarItem>
            <MenubarItem>Redo</MenubarItem>
          </MenubarContent>
        </MenubarMenu>

        {/* View Menu */}

        <MenubarMenu>
          <MenubarTrigger>View</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>
              <ZoomInIcon />
              Zoom In
            </MenubarItem>
            <MenubarItem>
              <ZoomOutIcon />
              Zoom Out
            </MenubarItem>
            <MenubarItem>
              <ScanEye />
              Fit View
            </MenubarItem>
            <MenubarSeparator />
            <MenubarItem
              onClick={() => triggerCustomEvent("toggle-sidebar", undefined)}
            >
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
