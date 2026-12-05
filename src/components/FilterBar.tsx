import type { Filter } from "../types";

interface FilterBarProps {
  options: Filter[];
  active: Filter;
  onChange: (filter: Filter) => void;
}

export function FilterBar({ options, active, onChange }: FilterBarProps) {
  return (
    <div className="filters">
      {options.map(c => (
        <button key={c} className={active === c ? "active" : ""} onClick={() => onChange(c)}>{c}</button>
      ))}
    </div>
  );
}
