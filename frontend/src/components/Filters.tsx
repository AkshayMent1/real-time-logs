import React, { useEffect, useRef, useState } from "react";

interface FiltersState {
  level: string;
  service: string;
  q: string;
}

interface Props {
  filters: FiltersState;
  setFilters: React.Dispatch<React.SetStateAction<FiltersState>>;
}

export default function Filters({ filters, setFilters }: Props) {
  const [inputValue, setinputValue] = useState<string>("");
  const searchRef = useRef<number>(0);
  useEffect(() => {
    if (searchRef.current) clearTimeout(searchRef.current);
    searchRef.current = setTimeout(() => {
      setFilters((f) => ({ ...f, q: inputValue }));
    }, 500);
  }, [inputValue]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setinputValue(e.target.value);
  };

  return (
    <div className="filters">
      <select
        value={filters.level}
        onChange={(e) => setFilters((f) => ({ ...f, level: e.target.value }))}
      >
        <option value="">All levels</option>
        <option>INFO</option>
        <option>WARN</option>
        <option>ERROR</option>
      </select>
      <select
        value={filters.service}
        onChange={(e) => setFilters((f) => ({ ...f, service: e.target.value }))}
      >
        <option value="">All services</option>
        <option>auth</option>
        <option>payments</option>
        <option>notifications</option>
      </select>
      <input
        placeholder="search message"
        value={inputValue}
        onChange={handleChange}
      />
      <button onClick={() => setFilters({ level: "", service: "", q: "" })}>
        Reset
      </button>
    </div>
  );
}
