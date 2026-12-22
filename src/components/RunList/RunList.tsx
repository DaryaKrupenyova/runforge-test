import type { Run, SortField, SortDirection, } from "../../types/run";
import { RunItem } from "../RunItem/RunItem";
import "./RunList.css";

type RunListProps = {
  runs: Run[];
  onSelect: (run: Run) => void;
  sortField: SortField;
  sortDirection: SortDirection;
  onSort: (field: SortField) => void;
};

export function RunList({ runs, onSelect, sortField, sortDirection, onSort }: RunListProps) {
  function getSortIcon(field: SortField) {
    if (field !== sortField) return "↕";
  
    return sortDirection === "asc" ? "↑" : "↓";
  }

  return (
    <div className="run-list">
      <div className="run-list__header">
        <span>Run</span>
        <span>Repository / Branch</span>
        <span>Status</span>

        <button
          type="button"
          className="run-list__sort"
          onClick={() => onSort("createdAt")}
          data-active={sortField === "createdAt"}
        >
          Created
          <span aria-hidden="true">
            {getSortIcon("createdAt")}
          </span>
        </button>

        <button
          type="button"
          className="run-list__sort"
          onClick={() => onSort("durationSeconds")}
          data-active={sortField === "durationSeconds"}
        >
          Duration
          <span aria-hidden="true">
            {getSortIcon("durationSeconds")}
          </span>
        </button>
      </div>

      <ul className="run-list__items">
        {runs.map((run) => (
          <RunItem
            key={run.id}
            run={run}
            onSelect={onSelect}
          />
        ))}
      </ul>
    </div>
  );
}