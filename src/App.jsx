import "./index.css";
import React, { useState } from "react";
import { candidates as initialData } from "./data/candidates";
import FilterBar from "./components/FilterBar";
import CandidateList from "./components/CandidateList";
import calculatePriority from "./components/CalculatePriority";
import CandidateModal from "./components/CandidateModal";
import Summary from "./components/Summary";
import ComparisonPanel from "./components/ComparisonPanel";

export default function App() {
  const [data, setData] = useState(initialData);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [filters, setFilters] = useState({
    assignment: 0,
    video: 0,
    ats: 0,
  });
  const [selected, setSelected] = useState(null);
  const [reviewedIds, setReviewedIds] = useState([]);
  const [compareList, setCompareList] = useState([]);

  //  Search filter
  let filteredData = data
    .filter(
      (c) =>
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.college.toLowerCase().includes(search.toLowerCase()),
    )
    .filter((c) => c.assignment_score >= filters.assignment)
    .filter((c) => c.video_score >= filters.video)
    .filter((c) => c.ats_score >= filters.ats);

  //  Sorting
  if (sortBy === "assignment") {
    filteredData.sort((a, b) => b.assignment_score - a.assignment_score);
  }

  if (sortBy === "priority") {
    filteredData.sort((a, b) => {
      const order = { P0: 0, P1: 1, P2: 2, P3: 3 };
      return (
        order[calculatePriority(a).label] - order[calculatePriority(b).label]
      );
    });
  }

  return (
    <div className="p-5 md:px-25 md:py-10 max-w-7xl mx-auto ">
      <h1 className="text-2xl md:text-3xl font-bold mb-4">
        Candidate Dashboard
      </h1>
      <ComparisonPanel
        compareList={compareList}
        setCompareList={setCompareList}
      />
      <Summary data={data} reviewedIds={reviewedIds} />

      <FilterBar
        search={search}
        setSearch={setSearch}
        sortBy={sortBy}
        setSortBy={setSortBy}
        filters={filters}
        setFilters={setFilters}
      />

      <CandidateList
        data={filteredData}
        setSelected={setSelected}
        setReviewedIds={setReviewedIds}
        compareList={compareList}
        setCompareList={setCompareList}
      />
      
      <CandidateModal
        selected={selected}
        setSelected={setSelected}
        data={data}
        setData={setData}
      />
    </div>
  );
}
