import type { Teardown } from "./types";
import { eternalVsSwiggy } from "./eternal-vs-swiggy";

export const teardowns: Teardown[] = [eternalVsSwiggy];

export function getTeardown(slug: string): Teardown | undefined {
  return teardowns.find((t) => t.slug === slug);
}

export type { Teardown } from "./types";
