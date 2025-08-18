import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function map(
  value: number,
  range: [number, number],
  maprange: [number, number],
) {
  return (
    ((value - range[0]) / (range[1] - range[0])) * (maprange[1] - maprange[0]) +
    maprange[0]
  );
}
