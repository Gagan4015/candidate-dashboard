import React from "react";
import calculatePriority from "./CalculatePriority";

export default function CandidateModal({
  selected,
  setSelected,
  data,
  setData,
}) {
  if (!selected) return null;

  const priority = calculatePriority(selected);

  const updateScore = (field, value) => {
    const updated = data.map((c) =>
      c.id === selected.id ? { ...c, [field]: Number(value) } : c,
    );

    setData(updated);

    // update selected 
    setSelected({
      ...selected,
      [field]: Number(value),
    });
  };

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex justify-center items-center">
      <div className="bg-white p-6 rounded w-[90%] md:w-125 glass transition-all duration-400 ">
        {/* Header */}
        <div className="flex justify-between mb-4">
          <h2 className="text-xl font-bold">{selected.name}</h2>
          <button
            onClick={() => setSelected(null)}
            className="text-red-500 font-bold"
          >
            X
          </button>
        </div>

        {/* Scores */}
        <div className="space-y-3 text-sm">
          {/* Assignment */}
          <div>
            <label>Assignment: {selected.assignment_score}</label>
            <input
              type="range"
              min="0"
              max="100"
              value={selected.assignment_score}
              onChange={(e) => updateScore("assignment_score", e.target.value)}
              className="w-full"
            />
          </div>

          {/* Video */}
          <div>
            <label>Video: {selected.video_score}</label>
            <input
              type="range"
              min="0"
              max="100"
              value={selected.video_score}
              onChange={(e) => updateScore("video_score", e.target.value)}
              className="w-full"
            />
          </div>

          {/* ATS */}
          <div>
            <label>ATS: {selected.ats_score}</label>
            <input
              type="range"
              min="0"
              max="100"
              value={selected.ats_score}
              onChange={(e) => updateScore("ats_score", e.target.value)}
              className="w-full"
            />
          </div>

          {/* GitHub */}
          <div>
            <label>GitHub: {selected.github_score}</label>
            <input
              type="range"
              min="0"
              max="100"
              value={selected.github_score}
              onChange={(e) => updateScore("github_score", e.target.value)}
              className="w-full"
            />
          </div>

          {/* Communication */}
          <div>
            <label>Communication: {selected.communication_score}</label>
            <input
              type="range"
              min="0"
              max="100"
              value={selected.communication_score}
              onChange={(e) =>
                updateScore("communication_score", e.target.value)
              }
              className="w-full"
            />
          </div>

          {/* Priority */}
          <p className="mt-3 font-semibold">Priority: {priority.label}</p>
        </div>
      </div>
    </div>
  );
}
