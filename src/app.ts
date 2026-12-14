import express, { type Request, type Response } from "express";
import { readings, pendingCount, filterReadings } from "./catalog.ts";

export const app = express();

app.get("/", (_request: Request, response: Response) => {
  response.json({
    name: "Reading Catalog",
    endpoints: ["/readings", "/readings/count"],
  });
});

app.get("/readings", (request: Request, response: Response) => {
  const { status } = request.query;

  if (status !== undefined && status !== "pending" && status !== "completed") {
    return response.status(400).json({ error: "Invalid status" });
  }

  const items = status === undefined ? readings : filterReadings(status);

  const { search } = request.query;

  if (search !== undefined && typeof search !== "string") {
    return response.status(400).json({ error: "Invalid search" });
  }

  const result = search === undefined ? items : items.filter((reading) =>
    reading.title.toLowerCase().includes(search.toLowerCase())
  );

  return response.json(result);
});

app.get("/readings/count", (_request: Request, response: Response) => {
  response.json({
    total: readings.length,
    pending: pendingCount,
    completed: readings.length - pendingCount,
    completionPercentage: readings.length === 0
      ? 0
      : ((readings.length - pendingCount) / readings.length) * 100,
  });
});
