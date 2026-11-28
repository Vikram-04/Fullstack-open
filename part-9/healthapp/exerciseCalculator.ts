interface Result {
  periodLength: number;
  trainingDays: number;
  success: boolean;
  rating: 1 | 2 | 3;
  ratingDescription:
    | "Got something done"
    | "Close to target"
    | "Target reached";
  target: number;
  average: number;
}
function calculateExercises(exercises: number[], target: number): Result {
  const l: number = exercises.length;
  const d: number = exercises.reduce((count: number, ex: number): number => {
    if (ex !== 0) return 1 + count;
    return count;
  }, 0);
  const avg: number = exercises.reduce((s, ex) => s + ex, 0) / l;
  let r: 1 | 2 | 3;
  if (avg < 0.5 * target) r = 1;
  else if (avg >= 0.5 * target && avg < 0.99 * target) r = 2;
  else r = 3;
  let desc: "Got something done" | "Close to target" | "Target reached";
  if (r === 1) desc = "Got something done";
  else if (r === 2) desc = "Close to target";
  else desc = "Target reached";
  return {
    periodLength: l,
    trainingDays: d,
    success: avg >= target,
    rating: r,
    ratingDescription: desc,
    target: target,
    average: avg,
  };
}
console.log(calculateExercises([3, 0, 2, 4.5, 0, 3, 1], 2));
