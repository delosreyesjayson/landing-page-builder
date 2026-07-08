import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function titleCase(str: string): string {
  if (!str) return ""

  return str
    .toLowerCase()
    .split(/\s+/)
    .map((word) => {
      // Handle hyphenated words or apostrophes
      return word.replace(/^(.)|(-.|'.)/g, (match) => match.toUpperCase())
    })
    .join(" ")
}
