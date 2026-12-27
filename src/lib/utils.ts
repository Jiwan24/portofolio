import type { CSSProperties } from "react";

export function cn(
  ...classes: Array<string | false | null | undefined>
): string {
  return classes.filter(Boolean).join(" ");
}

export function revealDelay(index: number): CSSProperties {
  return { "--i": index } as CSSProperties;
}
