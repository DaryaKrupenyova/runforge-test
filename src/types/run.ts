export type RunStatus = "queued" | "running" | "succeeded" | "failed";

export type RunFilter = RunStatus | "all";

export type Run = {
    id: string;
    name: string;
    repository: string;
    branch: string;
    status: RunStatus;
    createdAt: string;
    durationSeconds?: number;
    logs: string[];
    result?: string;
};

export type SortField = "createdAt" | "durationSeconds";

export type SortDirection = "asc" | "desc";