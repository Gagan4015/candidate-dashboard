import React from "react";

export default function FilterBar({
  search,
  setSearch,
  sortBy,
  setSortBy,
  filters,
  setFilters,
}) {
  return (
    <div className="glass p-4 mb-4 flex flex-col gap-4">
      {/* Search + Sort */}
      <div className="flex flex-col md:flex-row gap-3">
        <input
          type="text"
          placeholder="Search by name..."
          className="border border-gray-400 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-200 w-full"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="border border-gray-500 rounded p-2 focus:outline-none focus:ring-2 focus:ring-indigo-200 "
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="">Sort By</option>
          <option value="priority">Priority</option>
          <option value="assignment">Assignment Score</option>
        </select>
      </div>

      {/* Range Filters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Assignment */}
        <div>
          <label>Assignment ≥ {filters.assignment}</label>
          <input
            type="range"
            min="0"
            max="100"
            value={filters.assignment}
            onChange={(e) =>
              setFilters({
                ...filters,
                assignment: Number(e.target.value),
              })
            }
            className="w-full"
          />
        </div>

        {/* Video */}
        <div>
          <label>Video ≥ {filters.video}</label>
          <input
            type="range"
            min="0"
            max="100"
            value={filters.video}
            onChange={(e) =>
              setFilters({
                ...filters,
                video: Number(e.target.value),
              })
            }
            className="w-full"
          />
        </div>

        {/* ATS */}
        <div>
          <label>ATS ≥ {filters.ats}</label>
          <input
            type="range"
            min="0"
            max="100"
            value={filters.ats}
            onChange={(e) =>
              setFilters({
                ...filters,
                ats: Number(e.target.value),
              })
            }
            className="w-full"
          />
        </div>
      </div>
    </div>
  );
}
