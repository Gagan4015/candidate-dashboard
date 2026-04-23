import React from "react";
import calculatePriority from "./CalculatePriority";

export default function Summary({ data, reviewedIds }) {
  const total = data.length;

  const reviewed = reviewedIds.length;

  const shortlisted = data.filter((c) => {
    const p = calculatePriority(c).label;
    return p === "P0" || p === "P1";
  }).length;

  const pending = total - reviewed;

  return (
    <div className=" grid grid-cols-2 md:grid-cols-4 ga mb-5">
      <div className="glass p-4 text-center hover:shadow-sm transition  border rounded ">
        <p className="text-sm">Total</p>
        <h2 className="font-bold text-lg">{total}</h2>
      </div>

      <div className="glass p-4 text-center hover:shadow-sm transition  border rounded ">
        <p className="text-sm">Reviewed</p>
        <h2 className="font-bold text-lg">{reviewed}</h2>
      </div>

      <div className="glass p-4 text-center hover:shadow-sm transition  border rounded ">
        <p className="text-sm">Shortlisted</p>
        <h2 className="font-bold text-lg">{shortlisted}</h2>
      </div>

      <div className="glass p-4 text-center hover:shadow-sm transition  border rounded ">
        <p className="text-sm">Pending</p>
        <h2 className="font-bold text-lg">{pending}</h2>
      </div>
    </div>
  );
}