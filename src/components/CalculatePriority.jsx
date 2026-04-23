export default function CalculatePriority(candidate) {
  const score =
    candidate.assignment_score * 0.3 +
    candidate.video_score * 0.25 +
    candidate.ats_score * 0.2 +
    candidate.github_score * 0.15 +
    candidate.communication_score * 0.1;

  if (score >= 80) return { label: "P0", color: "green" };
  if (score >= 65) return { label: "P1", color: "yellow" };
  if (score >= 50) return { label: "P2", color: "orange" };
  return { label: "P3", color: "red" };
}