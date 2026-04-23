import React from "react";
import calculatePriority from "./CalculatePriority";

export default function CandidateList({
  data,
  setSelected,
  setReviewedIds,
  compareList,
  setCompareList,
}) {
  const desktopCols = "2fr 2fr 1fr 1fr 1fr 80px 90px";

  return (
    <div className="grid gap-3">
      {/* Header Row */}
      <div
        className="hidden md:grid px-4 text-xs font-semibold text-gray-400 uppercase tracking-wide"
        style={{ gridTemplateColumns: desktopCols, columnGap: "8px" }}
      >
        <span>Name</span>
        <span>College</span>
        <span className="text-center">Assignment</span>
        <span className="text-center">Video</span>
        <span className="text-center">ATS</span>
        <span></span>
        <span></span>
      </div>

      {data.map((candidate) => {
        const priority = calculatePriority(candidate);

        return (
          <div
            key={candidate.id}
            onClick={() => {
              setSelected(candidate);
              setReviewedIds((prev) =>
                prev.includes(candidate.id) ? prev : [...prev, candidate.id]
              );
            }}
            className="transition-all duration-400 glass p-4 hover:shadow-md cursor-pointer"
          >
            {/* Mobile layout  */}
            <div className="flex flex-col gap-2 md:hidden text-sm">
              <p><span className="font-semibold">Name:</span> {candidate.name}</p>
              <p><span className="font-semibold">College:</span> {candidate.college}</p>
              <div className="flex gap-4">
                <p><span className="font-semibold">Assignment:</span> {candidate.assignment_score}</p>
                <p><span className="font-semibold">Video:</span> {candidate.video_score}</p>
                <p><span className="font-semibold">ATS:</span> {candidate.ats_score}</p>
              </div>
              <div className="flex gap-3 mt-1">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (compareList.find((c) => c.id === candidate.id)) {
                      setCompareList(compareList.filter((c) => c.id !== candidate.id));
                    } else {
                      if (compareList.length < 2) {
                        setCompareList([...compareList, candidate]);
                      } else {
                        alert("You can compare max 2 candidates");
                      }
                    }
                  }}
                  className="text-sm bg-blue-500 text-white px-2 py-1 rounded"
                >
                  {compareList.find((c) => c.id === candidate.id) ? "Remove" : "Compare"}
                </button>
                <span className={`px-3 py-1 rounded text-center font-semibold text-sm ${
                  priority.color === "green" ? "bg-green-500" :
                  priority.color === "yellow" ? "bg-yellow-500" :
                  priority.color === "orange" ? "bg-orange-500" : "bg-red-500"
                }`}>
                  {priority.label}
                </span>
              </div>
            </div>

            {/* Desktop layout  */}
            <div
              className="hidden md:grid items-center text-sm"
              style={{ gridTemplateColumns: desktopCols, columnGap: "8px" }}
            >
              <span className="font-medium truncate">{candidate.name}</span>
              <span className="text-gray-500 truncate">{candidate.college}</span>
              <span className="text-center">{candidate.assignment_score}</span>
              <span className="text-center">{candidate.video_score}</span>
              <span className="text-center">{candidate.ats_score}</span>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if (compareList.find((c) => c.id === candidate.id)) {
                    setCompareList(compareList.filter((c) => c.id !== candidate.id));
                  } else {
                    if (compareList.length < 2) {
                      setCompareList([...compareList, candidate]);
                    } else {
                      alert("You can compare max 2 candidates");
                    }
                  }
                }}
                className="text-sm cursor-pointer bg-blue-500 text-white px-2 py-1 rounded"
              >
                {compareList.find((c) => c.id === candidate.id) ? "Remove" : "Compare"}
              </button>

              <span className={`px-3 py-1 rounded text-center font-semibold ${
                priority.color === "green" ? "bg-green-500" :
                priority.color === "yellow" ? "bg-yellow-500" :
                priority.color === "orange" ? "bg-orange-500" : "bg-red-500"
              }`}>
                {priority.label}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
