import "./RunState.css";

type RunStateProps = {
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  isLoading?: boolean;
  isError?: boolean;
};

export function RunState({
  title,
  description,
  actionLabel,
  onAction,
  isLoading = false,
  isError = false,
}: RunStateProps) {
  return (
    <div
      className="run-state"
      role={isError ? "alert" : "status"}
    >
      {isLoading && (
        <span
          className="run-state__spinner"
          aria-hidden="true"
        />
      )}

      <h2 className="run-state__title">
        {title}
      </h2>

      {description && (
        <p className="run-state__description">
          {description}
        </p>
      )}

      {actionLabel && onAction && (
        <button
          type="button"
          className="run-state__button"
          onClick={onAction}
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}