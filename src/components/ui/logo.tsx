import { StackerIcon } from "./icons";

export default function Logo() {
  return (
    <h1 className="flex items-center justify-center gap-1">
      <StackerIcon className="size-5" />
      <span className="font-bold text-indigo-600 uppercase text-xs tracking-wider">
        Stacker
      </span>
    </h1>
  );
}
