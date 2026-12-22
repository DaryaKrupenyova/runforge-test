import type { Run } from "../types/run";
import { mockRuns } from "../mocks/runs";

export async function fetchRuns(fail: boolean = false): Promise<Run[]> {
  await new Promise((resolve) => setTimeout(resolve, 600));
  if (fail) {
    throw new Error("Failed to fetch runs");
  }
  return mockRuns;
}
