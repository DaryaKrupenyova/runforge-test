import type { Run, RunFilter } from "../../types/run";
import "./RunFilters.css";

type RunFiltersProps = {
  runs: Run[];
  query: string;
  setQuery: (query: string) => void;
  filter: RunFilter;
  setFilter: (filter: RunFilter) => void;
};

const filters: RunFilter[] = [
  "all",
  "queued",
  "running",
  "succeeded",
  "failed",
];

export function RunFilters({
  runs,
  query,
  setQuery,
  filter,
  setFilter,
}: RunFiltersProps) {
  function getCount(value: RunFilter) {
    if (value === "all") {
      return runs.length;
    }

    return runs.filter((run) => run.status === value).length;
  }

  return (
    <div className="run-filters">
      <div className="run-filters__buttons">
        {filters.map((value) => (
          <button
            key={value}
            type="button"
            className="run-filters__button"
            aria-pressed={filter === value}
            onClick={() => setFilter(value)}
          >
            {value}

            <span className="run-filters__count">
              {getCount(value)}
            </span>
          </button>
        ))}
      </div>

      <input
        className="run-filters__search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search runs or repositories"
        aria-label="Search runs or repositories"
      />
    </div>
  );
}