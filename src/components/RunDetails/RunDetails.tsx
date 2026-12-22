import type { Run } from "../../types/run";
import { StatusBadge } from "../StatusBadge/StatusBadge";
import { formatDate } from "../../utils/formatDate";
import { formatDuration } from "../../utils/formatDuration";
import { useRef, useEffect } from "react";
import "./RunDetails.css";

type RunDetailsProps = {
  run: Run;
  onClose: () => void;
};

export function RunDetails({ run, onClose }: RunDetailsProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="run-details"
      aria-labelledby="run-details-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          dialogRef.current?.close();
        }
      }}
    >
      <div className="run-details__content">
        <div className="run-details__header">
          <span className="run-details__id">
            Run #{run.id}
          </span>
  
          <button
            type="button"
            className="run-details__close"
            aria-label="Close details"
            onClick={() => dialogRef.current?.close()}
          >
            ×
          </button>
        </div>
  
        <h2
          className="run-details__title"
          id="run-details-title"
        >
          {run.name}
        </h2>
  
        <StatusBadge status={run.status} />
  
        <dl className="run-details__info">
          <dt>Repository</dt>
          <dd>{run.repository}</dd>
  
          <dt>Branch</dt>
          <dd className="run-details__branch">
            {run.branch}
          </dd>
  
          <dt>Created</dt>
          <dd>
            <time dateTime={run.createdAt}>
              {formatDate(run.createdAt)}
            </time>
          </dd>
  
          <dt>Duration</dt>
          <dd>{formatDuration(run.durationSeconds)}</dd>
        </dl>
  
        <section className="run-details__section">
          <h3 className="run-details__subtitle">
            Execution logs
          </h3>
  
          <ol className="run-details__logs">
            {run.logs.map((log, index) => (
              <li key={index} className="run-details__log">
                <span className="run-details__line-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
  
                <span>{log}</span>
              </li>
            ))}
          </ol>
        </section>
  
        {run.result && (
          <section className="run-details__section">
            <h3 className="run-details__subtitle">
              Result
            </h3>
  
            <p className="run-details__result">
              {run.result}
            </p>
          </section>
        )}
      </div>
    </dialog>
  );
}