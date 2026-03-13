import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const BLOBS = {
  teal: ["#00B894", "#0099BB"],
  green: ["#15A85B", "#00B894"],
  purple: ["#7C3AED", "#2266DD"],
  pink: ["#E91E8C", "#7C3AED"],
  orange: ["#E85D26", "#D4900A"],
  cyan: ["#0099BB", "#2266DD"],
  amber: ["#D4900A", "#E85D26"],
  blue: ["#2266DD", "#7C3AED"],
} as const;

export type BlobColor = keyof typeof BLOBS;
