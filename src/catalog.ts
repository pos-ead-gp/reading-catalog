import { readings, type Reading } from "./data/readings.ts";

export { readings };

export const pendingCount = readings.filter(
  (reading) => !reading.completed
).length;

export function filterReadings(status: "pending" | "completed"): Reading[] {
  return readings.filter(
    (reading) => reading.completed === (status === "completed")
  );
}

export function findReadingById(id: number): Reading | undefined {
  return readings.find((reading) => reading.id === id);
}
