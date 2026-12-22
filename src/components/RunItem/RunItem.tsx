import type { Run } from "../../types/run";
import { formatDuration } from "../../utils/formatDuration";
import { formatDate } from "../../utils/formatDate";
import { StatusBadge } from "../StatusBadge/StatusBadge";
import "./RunItem.css";

type RunItemProps = {
  run: Run;
  onSelect: (run: Run) => void;
};

export function RunItem({ run, onSelect }: RunItemProps) {
  return (
    <li className="run-item">
      <button
        type="button"
        className="run-item__button"
        onClick={() => onSelect(run)}
        aria-haspopup="dialog"
      >
        <span className="run-item__info run-item__info--main">
          <span className="run-item__name">
            {run.name}
          </span>

          <span className="run-item__id">
            #{run.id}
          </span>
        </span>

        <span className="run-item__info run-item__info--repo">
          <span className="run-item__repository">
            {run.repository}
          </span>

          <span className="run-item__branch">
            {run.branch}
          </span>
        </span>

        <StatusBadge status={run.status} />

        <time
          className="run-item__date"
          dateTime={run.createdAt}
        >
          {formatDate(run.createdAt)}
        </time>

        <span className="run-item__duration">
          {formatDuration(run.durationSeconds)}
        </span>

        <span className="run-item__arrow" aria-hidden="true">
          →
        </span>
      </button>
    </li>
  );
}