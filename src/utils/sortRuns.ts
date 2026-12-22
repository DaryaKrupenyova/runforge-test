import type { Run, SortField, SortDirection } from "../types/run";

export function sortRuns(
  runs: Run[],
  field: SortField,
  direction: SortDirection
): Run[] {
  return [...runs].sort((a, b) => {
    const aValue = field === "createdAt"
      ? new Date(a.createdAt).getTime()
      : a.durationSeconds;

    const bValue = field === "createdAt"
      ? new Date(b.createdAt).getTime()
      : b.durationSeconds;

    if (aValue === undefined && bValue === undefined) return 0;
    if (aValue === undefined) return 1;
    if (bValue === undefined) return -1;

    return direction === "asc"
      ? aValue - bValue
      : bValue - aValue;
  });
}