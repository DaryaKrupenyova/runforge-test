import type { SortField, SortDirection } from "../../types/run";
import "./RunSort.css";

type RunSortProps = {
  sortField: SortField;
  sortDirection: SortDirection;
  onChange: (field: SortField, direction: SortDirection) => void;
};

type SortOption = {
  label: string;
  field: SortField;
  direction: SortDirection;
};

const sortOptions: SortOption[] = [
  { label: "Newest first", field: "createdAt", direction: "desc" },
  { label: "Oldest first", field: "createdAt", direction: "asc" },
  { label: "Longest first", field: "durationSeconds", direction: "desc" },
  { label: "Shortest first", field: "durationSeconds", direction: "asc" },
];

export function RunSort({
  sortField,
  sortDirection,
  onChange,
}: RunSortProps) {
  function handleChange(value: string) {
    const option = sortOptions.find(
      (item) => `${item.field}-${item.direction}` === value
    );

    if (option) {
      onChange(option.field, option.direction);
    }
  }

  return (
    <label className="run-sort">
      <span className="run-sort__label">Sort by</span>

      <select
        className="run-sort__select"
        value={`${sortField}-${sortDirection}`}
        onChange={(e) => handleChange(e.target.value)}
      >
        {sortOptions.map(({ label, field, direction }) => (
          <option
            key={`${field}-${direction}`}
            value={`${field}-${direction}`}
          >
            {label}
          </option>
        ))}
      </select>
    </label>
  );
}