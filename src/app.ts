import express, { type Request, type Response } from "express";
import { readings, pendingCount, filterReadings, findReadingById } from "./catalog.ts";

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

app.get("/readings/:id", (request: Request, response: Response) => {
  const rawId = request.params.id;

  if (typeof rawId !== "string" || !/^[1-9]\d*$/.test(rawId)) {
    return response.status(400).json({ error: "Invalid reading ID" });
  }

  const id = Number(rawId);

  if (!Number.isSafeInteger(id)) {
    return response.status(400).json({ error: "Invalid reading ID" });
  }

  const reading = findReadingById(id);

  if (!reading) {
    return response.status(404).json({ error: "Reading not found" });
  }

  return response.json(reading);
});
