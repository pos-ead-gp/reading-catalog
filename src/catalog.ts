export type Reading = {
  title: string;
  completed: boolean;
};

export const readings: Reading[] = [
  { title: "Pro Git", completed: false },
  { title: "Eloquent JavaScript", completed: true },
];

export const pendingCount = readings.filter(
  (reading) => !reading.completed
).length;

export function filterReadings(status: "pending" | "completed"): Reading[] {
  return readings.filter(
    (reading) => reading.completed === (status === "completed")
  );
}
