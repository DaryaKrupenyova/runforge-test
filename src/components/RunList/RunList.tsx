import type { Run } from "../../types/run";
import { RunItem } from "../RunItem/RunItem";
import "./RunList.css";

type RunListProps = {
  runs: Run[];
  onSelect: (run: Run) => void;
};

export function RunList({ runs, onSelect }: RunListProps) {
  return (
    <div className="run-list">
      <div className="run-list__header" aria-hidden="true">
        <span>Run</span>
        <span>Repository / Branch</span>
        <span>Status</span>
        <span>Created</span>
        <span>Duration</span>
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