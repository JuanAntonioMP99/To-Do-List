import React from "react";

const FilterBar = ({ filter, onFilterChange }) => {
  return (
    <div className="filter-bar">
      <button
        className={filter === "all" ? "active" : ""}
        onClick={() => onFilterChange("all")}
      >
        Todas
      </button>
      <button
        className={filter === "pending" ? "active" : ""}
        onClick={() => onFilterChange("pending")}
      >
        Pendientes
      </button>
      <button
        className={filter === "done" ? "active" : ""}
        onClick={() => onFilterChange("done")}
      >
        Hechas
      </button>
    </div>
  );
};

export default FilterBar;
