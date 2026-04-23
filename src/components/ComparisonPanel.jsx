import React from "react";
import calculatePriority from "./CalculatePriority";

export default function ComparisonPanel({ compareList, setCompareList }) {
  if (compareList.length === 0) return null;

  return (
    <div className="mb-5 glass  border p-4 rounded bg-gray-50">
      <div className="flex justify-between mb-3">
        <h2 className="font-bold">Comparison</h2>

        <button
          onClick={() => setCompareList([])}
          className="text-red-500 text-sm"
        >
          Clear
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-3  ">
        {compareList.map((c) => {
          const p = calculatePriority(c);

          return (
            <div
              key={c.id}
              className="border border-gray-200 p-3 rounded bg-white/30"
            >
              <h3 className="font-semibold">{c.name}</h3>

              <p>Assignment: {c.assignment_score}</p>
              <p>Video: {c.video_score}</p>
              <p>ATS: {c.ats_score}</p>
              <p>GitHub: {c.github_score}</p>
              <p>Communication: {c.communication_score}</p>

              <p className="mt-2 font-semibold">Priority: {p.label}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
