import type { RunStatus } from "../../types/run";
import "./StatusBadge.css";

type StatusBadgeProps = {
  status: RunStatus;
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span className={`status-badge status-badge--${status}`}>{status}</span>
  );
}